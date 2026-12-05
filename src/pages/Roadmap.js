import React from "react";
import { CircleCheck, Circle, ArrowUpRight, Clock3 } from "lucide-react";

function Roadmap({
  topics,
  completedLessonIds,
  quizResults,
  completedTaskIds,
  solvedDebugIds,
  onOpenLesson
}) {
  return (
    <section className="page-section">
      <div className="section-header-row">
        <div>
          <h2>Python Learning Roadmap</h2>
          <p className="page-description">
            Follow the step-by-step path from Python fundamentals to object-oriented design.
          </p>
        </div>
      </div>

      <div className="roadmap-timeline">
        {topics.map((topic, index) => {
          const doneLessons = topic.lessons.filter((l) =>
            completedLessonIds.includes(l.id)
          ).length;
          const allLessonsDone = doneLessons === topic.lessons.length;
          const quizDone = Boolean(quizResults[topic.id]);
          const tasksDone = topic.tasks.filter((t) =>
            completedTaskIds.includes(t.id)
          ).length;
          const debugsDone = topic.debugs.filter((d) =>
            solvedDebugIds.includes(d.id)
          ).length;

          return (
            <article className="roadmap-card" key={topic.id}>
              <div className="roadmap-card-header">
                <div className="roadmap-step-info">
                  <span className="roadmap-step-badge">
                    Step {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={`level-tag level-${topic.level.toLowerCase()}`}>
                    {topic.level}
                  </span>
                  <span className="roadmap-time">
                    <Clock3 size={14} /> {topic.estimatedTime}
                  </span>
                </div>

                <button
                  type="button"
                  className="inline-action-btn"
                  onClick={() => onOpenLesson(topic.id, topic.lessons[0].id)}
                >
                  Open Module <ArrowUpRight size={15} />
                </button>
              </div>

              <h3>{topic.title}</h3>
              <p className="roadmap-desc">{topic.description}</p>

              <div className="roadmap-lessons-grid">
                {topic.lessons.map((lesson) => {
                  const isDone = completedLessonIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className={`roadmap-lesson-pill ${isDone ? "done" : ""}`}
                      onClick={() => onOpenLesson(topic.id, lesson.id)}
                    >
                      {isDone ? <CircleCheck size={16} /> : <Circle size={16} />}
                      <span>{lesson.title}</span>
                    </button>
                  );
                })}
              </div>

              <div className="roadmap-milestones">
                <span className={allLessonsDone ? "milestone-done" : ""}>
                  Lessons: {doneLessons}/{topic.lessons.length}
                </span>
                <span className={quizDone ? "milestone-done" : ""}>
                  Quiz: {quizDone ? "Completed" : "Pending"}
                </span>
                <span className={tasksDone === topic.tasks.length ? "milestone-done" : ""}>
                  Tasks: {tasksDone}/{topic.tasks.length}
                </span>
                <span className={debugsDone === topic.debugs.length ? "milestone-done" : ""}>
                  Debug: {debugsDone}/{topic.debugs.length}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Roadmap;
