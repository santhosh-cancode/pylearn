import { doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import pythonTopics from "../data/pythonTopics";
import {
  assertActiveUserUid,
  safeGetDoc,
  safeWriteOp
} from "./firestoreHelpers";

const ALL_LESSON_IDS = pythonTopics.flatMap((topic) =>
  topic.lessons.map((lesson) => lesson.id)
);
const TOTAL_LESSONS = ALL_LESSON_IDS.length;
const TOTAL_QUIZZES = pythonTopics.length;
const TOTAL_TASKS = pythonTopics.reduce(
  (sum, topic) => sum + topic.tasks.length,
  0
);
const TOTAL_DEBUGS = pythonTopics.reduce(
  (sum, topic) => sum + topic.debugs.length,
  0
);
const TOTAL_MILESTONES =
  TOTAL_LESSONS + TOTAL_QUIZZES + TOTAL_TASKS + TOTAL_DEBUGS;

function uniqueIds(list) {
  if (!Array.isArray(list)) return [];
  return Array.from(new Set(list.filter((item) => typeof item === "string")));
}

function findLessonMeta(topicId, lessonId) {
  const topic = pythonTopics.find((t) => t.id === topicId);
  if (!topic) return null;
  const lesson = topic.lessons.find((l) => l.id === lessonId);
  if (!lesson) return null;
  return {
    topicId: topic.id,
    lessonId: lesson.id,
    title: lesson.title
  };
}

export function normalizeProgressState(raw = {}) {
  const completedLessonIds = uniqueIds(raw.completedLessonIds).filter((id) =>
    ALL_LESSON_IDS.includes(id)
  );
  const incompleteLessonIds = ALL_LESSON_IDS.filter(
    (id) => !completedLessonIds.includes(id)
  );
  const quizResults =
    raw.quizResults && typeof raw.quizResults === "object"
      ? { ...raw.quizResults }
      : {};
  const completedQuizIds = uniqueIds([
    ...(Array.isArray(raw.completedQuizIds) ? raw.completedQuizIds : []),
    ...Object.keys(quizResults)
  ]);
  const completedTaskIds = uniqueIds(raw.completedTaskIds);
  const solvedDebugIds = uniqueIds(raw.solvedDebugIds);
  const lastVisitedLesson =
    raw.lastVisitedLesson &&
    raw.lastVisitedLesson.topicId &&
    raw.lastVisitedLesson.lessonId
      ? findLessonMeta(
          raw.lastVisitedLesson.topicId,
          raw.lastVisitedLesson.lessonId
        )
      : null;

  const earnedMilestones =
    completedLessonIds.length +
    Object.keys(quizResults).length +
    completedTaskIds.length +
    solvedDebugIds.length;

  const progressPercentage =
    TOTAL_MILESTONES > 0
      ? Math.round((earnedMilestones / TOTAL_MILESTONES) * 100)
      : 0;
  const lessonProgressPercentage =
    TOTAL_LESSONS > 0
      ? Math.round((completedLessonIds.length / TOTAL_LESSONS) * 100)
      : 0;

  return {
    completedLessonIds,
    incompleteLessonIds,
    quizResults,
    completedQuizIds,
    completedTaskIds,
    solvedDebugIds,
    lastVisitedLesson,
    progressPercentage,
    lessonProgressPercentage,
    lastUpdatedDate: raw.lastUpdatedDate || new Date().toISOString()
  };
}

export function buildEmptyProgress() {
  return normalizeProgressState({
    completedLessonIds: [],
    quizResults: {},
    completedQuizIds: [],
    completedTaskIds: [],
    solvedDebugIds: [],
    lastVisitedLesson: null,
    lastUpdatedDate: new Date().toISOString()
  });
}

function getProgressRefs(uid) {
  return {
    userRef: doc(db, "users", uid),
    lessonsRef: doc(db, "users", uid, "progress", "lessons"),
    quizzesRef: doc(db, "users", uid, "progress", "quizzes"),
    tasksRef: doc(db, "users", uid, "progress", "tasks"),
    summaryRef: doc(db, "users", uid, "progress", "summary")
  };
}

export async function saveUserProgress(uid, email, progressInput) {
  assertActiveUserUid(uid);

  const normalized = normalizeProgressState({
    ...progressInput,
    lastUpdatedDate: new Date().toISOString()
  });

  if (!db) {
    return normalized;
  }

  await safeWriteOp(async () => {
    const { userRef, lessonsRef, quizzesRef, tasksRef, summaryRef } =
      getProgressRefs(uid);
    const batch = writeBatch(db);

    batch.set(
      userRef,
      {
        uid,
        email: email || "",
        updatedAt: serverTimestamp()
      },
      { merge: true }
    );

    batch.set(lessonsRef, {
      completedLessonIds: normalized.completedLessonIds,
      incompleteLessonIds: normalized.incompleteLessonIds,
      lastVisitedLesson: normalized.lastVisitedLesson,
      updatedAt: serverTimestamp()
    });

    batch.set(quizzesRef, {
      completedQuizIds: normalized.completedQuizIds,
      quizResults: normalized.quizResults,
      updatedAt: serverTimestamp()
    });

    batch.set(tasksRef, {
      completedTaskIds: normalized.completedTaskIds,
      solvedDebugIds: normalized.solvedDebugIds,
      updatedAt: serverTimestamp()
    });

    batch.set(summaryRef, {
      uid,
      email: email || "",
      progressPercentage: normalized.progressPercentage,
      lessonProgressPercentage: normalized.lessonProgressPercentage,
      completedLessonsCount: normalized.completedLessonIds.length,
      incompleteLessonsCount: normalized.incompleteLessonIds.length,
      completedQuizzesCount: normalized.completedQuizIds.length,
      completedTasksCount: normalized.completedTaskIds.length,
      solvedDebugsCount: normalized.solvedDebugIds.length,
      lastVisitedLesson: normalized.lastVisitedLesson,
      lastUpdatedDate: normalized.lastUpdatedDate,
      updatedAt: serverTimestamp()
    });

    await batch.commit();
  });

  return normalized;
}

export async function loadOrInitializeUserProgress(uid, email) {
  if (!uid) {
    return buildEmptyProgress();
  }

  assertActiveUserUid(uid);

  if (!db) {
    return buildEmptyProgress();
  }

  const { lessonsRef, quizzesRef, tasksRef, summaryRef } = getProgressRefs(uid);

  const [lessonsSnap, quizzesSnap, tasksSnap, summarySnap] = await Promise.all([
    safeGetDoc(lessonsRef),
    safeGetDoc(quizzesRef),
    safeGetDoc(tasksRef),
    safeGetDoc(summaryRef)
  ]);

  const lessonsData = lessonsSnap.exists() ? lessonsSnap.data() : {};
  const quizzesData = quizzesSnap.exists() ? quizzesSnap.data() : {};
  const tasksData = tasksSnap.exists() ? tasksSnap.data() : {};
  const summaryData = summarySnap.exists() ? summarySnap.data() : {};

  const normalized = normalizeProgressState({
    completedLessonIds: lessonsData.completedLessonIds,
    quizResults: quizzesData.quizResults,
    completedQuizIds: quizzesData.completedQuizIds,
    completedTaskIds: tasksData.completedTaskIds,
    solvedDebugIds: tasksData.solvedDebugIds,
    lastVisitedLesson:
      lessonsData.lastVisitedLesson || summaryData.lastVisitedLesson || null,
    lastUpdatedDate: summaryData.lastUpdatedDate
  });

  if (
    !lessonsSnap.exists() ||
    !quizzesSnap.exists() ||
    !tasksSnap.exists() ||
    !summarySnap.exists()
  ) {
    await saveUserProgress(uid, email, normalized);
  }

  return normalized;
}

export async function resetUserProgress(uid, email) {
  return saveUserProgress(uid, email, buildEmptyProgress());
}
