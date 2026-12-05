import React from "react";
import { RotateCcw, BookOpen, Brain, SquareCheck, Bug } from "lucide-react";

function Progress({
  topics,
  completedLessonIds,
  quizResults,
  completedTaskIds,
  solvedDebugIds,
  onResetProgress,
  onOpenLesson
}) {
  const totalLessons = topics.reduce((sum, t) => sum + t.lessons.length, 0);
  const totalTasks = topics.reduce((sum, t) => sum + t.tasks.length, 0);
  const totalDebugs = topics.reduce((sum, t) => sum + t.debugs.length, 0);
  const completedQuizzes = Object.keys(quizResults).length;
  const totalMilestones = totalLessons + topics.length + totalTasks + totalDebugs;
  const earnedMilestones =
    completedLessonIds.length +
    completedQuizzes +
    completedTaskIds.length +
    solvedDebugIds.length;
  const overallPercent =
    totalMilestones > 0 ? Math.round((earnedMilestones / totalMilestones) * 100) : 0;

  return (
    <section className="page-section">
      <div className="section-header-row">
        <div>
          <h2>Study Progress &amp; Analytics</h2>
          <p className="page-description">
            Track your completion across lessons, quizzes, coding tasks, and debugging labs.
          </p>
        </div>

        <button
          type="button"
          className="secondary-btn"
          onClick={onResetProgress}
        >
          <RotateCcw size={15} /> Reset Progress
        </button>
      </div>

      <div className="progress-hero-card">
        <div>
          <p className="welcome-text">OVERALL COURSE MASTERY</p>
          <h3>{overallPercent}% Complete</h3>
          <p className="muted-text">
            {earnedMilestones} of {totalMilestones} total study milestones completed.
          </p>
        </div>
        <div className="progress-track large">
          <div className="progress-fill" style={{ width: `${overallPercent}%` }} />
        </div>
      </div>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">
            <BookOpen />
          </div>
          <p>Lessons</p>
          <h2>
            {completedLessonIds.length} / {totalLessons}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon purple">
            <Brain />
          </div>
          <p>Quizzes</p>
          <h2>
            {completedQuizzes} / {topics.length}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <SquareCheck />
          </div>
          <p>Coding Tasks</p>
          <h2>
            {completedTaskIds.length} / {totalTasks}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Bug />
          </div>
          <p>Debugging Labs</p>
          <h2>
            {solvedDebugIds.length} / {totalDebugs}
          </h2>
        </div>
      </section>

      <div className="module-progress-list">
        {topics.map((topic) => {
          const lessonsDone = topic.lessons.filter((l) =>
            completedLessonIds.includes(l.id)
          ).length;
          const quizResult = quizResults[topic.id];
          const tasksDone = topic.tasks.filter((t) =>
            completedTaskIds.includes(t.id)
          ).length;
          const debugsDone = topic.debugs.filter((d) =>
            solvedDebugIds.includes(d.id)
          ).length;

          const modTotal =
            topic.lessons.length + 1 + topic.tasks.length + topic.debugs.length;
          const modEarned =
            lessonsDone +
            (quizResult ? 1 : 0) +
            tasksDone +
            debugsDone;
          const modPct = Math.round((modEarned / modTotal) * 100);

          return (
            <article className="module-progress-row" key={topic.id}>
              <div className="module-progress-info">
                <div>
                  <h4>{topic.title}</h4>
                  <p>
                    Lessons {lessonsDone}/{topic.lessons.length} · Quiz{" "}
                    {quizResult
                      ? `${quizResult.score}/${quizResult.total}`
                      : "Pending"}{" "}
                    · Tasks {tasksDone}/{topic.tasks.length} · Debug{" "}
                    {debugsDone}/{topic.debugs.length}
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-action-btn"
                  onClick={() => onOpenLesson(topic.id, topic.lessons[0].id)}
                >
                  Study Module
                </button>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${modPct}%` }} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Progress;
