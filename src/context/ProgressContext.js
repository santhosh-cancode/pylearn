import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from "react";
import { useAuth } from "./AuthContext";
import {
  buildEmptyProgress,
  loadOrInitializeUserProgress,
  normalizeProgressState,
  resetUserProgress,
  saveUserProgress
} from "../services/progressService";

const ProgressContext = createContext(null);

function clearLegacyLocalCache() {
  try {
    localStorage.removeItem("pystudy_progress_v1");
  } catch {
    // Ignore storage access errors
  }
}

export function ProgressProvider({ children }) {
  const { currentUser, authLoading } = useAuth();
  const [progress, setProgress] = useState(buildEmptyProgress);
  const [progressLoading, setProgressLoading] = useState(true);
  const [progressError, setProgressError] = useState("");
  const progressRef = useRef(progress);
  const activeUidRef = useRef(null);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (authLoading) {
      setProgressLoading(true);
      return undefined;
    }

    if (!currentUser || !currentUser.uid) {
      activeUidRef.current = null;
      clearLegacyLocalCache();
      const empty = buildEmptyProgress();
      progressRef.current = empty;
      setProgress(empty);
      setProgressError("");
      setProgressLoading(false);
      return undefined;
    }

    let cancelled = false;
    const uid = currentUser.uid;
    const email = currentUser.email || "";
    activeUidRef.current = uid;
    setProgressLoading(true);
    setProgressError("");

    loadOrInitializeUserProgress(uid, email)
      .then((loaded) => {
        if (cancelled || activeUidRef.current !== uid) return;
        progressRef.current = loaded;
        setProgress(loaded);
        setProgressLoading(false);
      })
      .catch((err) => {
        if (cancelled || activeUidRef.current !== uid) return;
        setProgressError(
          err && err.message
            ? err.message
            : "Could not load your saved progress from Firestore."
        );
        setProgressLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [currentUser, authLoading]);

  const applyProgressUpdate = useCallback(
    (updater) => {
      if (!currentUser || !currentUser.uid) return;
      const uid = currentUser.uid;
      const email = currentUser.email || "";

      const nextRaw = updater(progressRef.current);
      const nextNormalized = normalizeProgressState({
        ...nextRaw,
        lastUpdatedDate: new Date().toISOString()
      });

      progressRef.current = nextNormalized;
      setProgress(nextNormalized);
      setProgressError("");

      saveUserProgress(uid, email, nextNormalized).catch((err) => {
        if (activeUidRef.current !== uid) return;
        setProgressError(
          err && err.message
            ? err.message
            : "Failed to save progress to Firestore."
        );
      });
    },
    [currentUser]
  );

  const toggleLessonComplete = useCallback(
    (lessonId) => {
      applyProgressUpdate((prev) => {
        const exists = prev.completedLessonIds.includes(lessonId);
        const completedLessonIds = exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId];
        return { ...prev, completedLessonIds };
      });
    },
    [applyProgressUpdate]
  );

  const recordLastVisitedLesson = useCallback(
    (topicId, lessonId) => {
      applyProgressUpdate((prev) => {
        if (
          prev.lastVisitedLesson &&
          prev.lastVisitedLesson.topicId === topicId &&
          prev.lastVisitedLesson.lessonId === lessonId
        ) {
          return prev;
        }
        return {
          ...prev,
          lastVisitedLesson: { topicId, lessonId }
        };
      });
    },
    [applyProgressUpdate]
  );

  const saveQuizResult = useCallback(
    (topicId, score, total) => {
      applyProgressUpdate((prev) => ({
        ...prev,
        quizResults: {
          ...prev.quizResults,
          [topicId]: {
            score,
            total,
            updatedAt: new Date().toISOString()
          }
        }
      }));
    },
    [applyProgressUpdate]
  );

  const markTaskSolved = useCallback(
    (taskId) => {
      applyProgressUpdate((prev) => {
        if (prev.completedTaskIds.includes(taskId)) return prev;
        return {
          ...prev,
          completedTaskIds: [...prev.completedTaskIds, taskId]
        };
      });
    },
    [applyProgressUpdate]
  );

  const markDebugSolved = useCallback(
    (debugId) => {
      applyProgressUpdate((prev) => {
        if (prev.solvedDebugIds.includes(debugId)) return prev;
        return {
          ...prev,
          solvedDebugIds: [...prev.solvedDebugIds, debugId]
        };
      });
    },
    [applyProgressUpdate]
  );

  const resetProgress = useCallback(async () => {
    if (!currentUser || !currentUser.uid) return;
    const uid = currentUser.uid;
    const email = currentUser.email || "";
    const empty = buildEmptyProgress();
    progressRef.current = empty;
    setProgress(empty);
    setProgressError("");

    try {
      await resetUserProgress(uid, email);
    } catch (err) {
      if (activeUidRef.current !== uid) return;
      setProgressError(
        err && err.message
          ? err.message
          : "Failed to reset progress in Firestore."
      );
    }
  }, [currentUser]);

  const value = {
    progress,
    progressLoading,
    progressError,
    toggleLessonComplete,
    recordLastVisitedLesson,
    saveQuizResult,
    markTaskSolved,
    markDebugSolved,
    resetProgress
  };

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used inside a ProgressProvider");
  }
  return ctx;
}
