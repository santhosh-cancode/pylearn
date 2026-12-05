import React, { useEffect, useState } from "react";
import {
  CircleCheck,
  Circle,
  Copy,
  Check,
  Play,
  ChevronLeft,
  ChevronRight,
  Brain
} from "lucide-react";

function Lessons({
  topics,
  selectedTopicId,
  selectedLessonId,
  onSelectLesson,
  completedLessonIds,
  onToggleLessonComplete,
  searchQuery,
  onStartModuleQuiz
}) {
  const [copied, setCopied] = useState(false);
  const [showOutput, setShowOutput] = useState(false);

  const flatLessons = topics.flatMap((topic) =>
    topic.lessons.map((lesson) => ({ topic, lesson }))
  );

  const activeEntry =
    flatLessons.find(
      (item) =>
        item.topic.id === selectedTopicId && item.lesson.id === selectedLessonId
    ) ||
    flatLessons.find((item) => item.topic.id === selectedTopicId) ||
    flatLessons[0];

  const activeIndex = flatLessons.indexOf(activeEntry);
  const prevEntry = activeIndex > 0 ? flatLessons[activeIndex - 1] : null;
  const nextEntry =
    activeIndex < flatLessons.length - 1 ? flatLessons[activeIndex + 1] : null;

  useEffect(() => {
    setShowOutput(false);
    setCopied(false);
  }, [activeEntry.lesson.id]);

  const query = searchQuery.trim().toLowerCase();
  const visibleTopics = query
    ? topics
        .map((topic) => ({
          ...topic,
          lessons: topic.lessons.filter(
            (lesson) =>
              lesson.title.toLowerCase().includes(query) ||
              lesson.summary.toLowerCase().includes(query) ||
              topic.title.toLowerCase().includes(query)
          )
        }))
        .filter((topic) => topic.lessons.length > 0)
    : topics;

  const isCompleted = completedLessonIds.includes(activeEntry.lesson.id);

  const handleCopyCode = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(activeEntry.lesson.codeExample).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="lessons-workspace">
      <aside className="lessons-sidebar" aria-label="Course lessons list">
        <div className="lessons-sidebar-header">
          <h3>Course Modules</h3>
          <span>
            {completedLessonIds.length}/{flatLessons.length} done
          </span>
        </div>

        {visibleTopics.length === 0 ? (
          <p className="muted-text">No lessons match &quot;{searchQuery}&quot;.</p>
        ) : (
          visibleTopics.map((topic) => (
            <div className="module-group" key={topic.id}>
              <div className="module-group-title">{topic.title}</div>
              <div className="module-lesson-buttons">
                {topic.lessons.map((lesson) => {
                  const done = completedLessonIds.includes(lesson.id);
                  const isCurrent = lesson.id === activeEntry.lesson.id;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      className={`lesson-nav-btn ${isCurrent ? "active" : ""} ${
                        done ? "done" : ""
                      }`}
                      onClick={() => onSelectLesson(topic.id, lesson.id)}
                    >
                      {done ? <CircleCheck size={16} /> : <Circle size={16} />}
                      <span>{lesson.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </aside>

      <article className="lesson-reader">
        <div className="lesson-reader-top">
          <div className="lesson-breadcrumb">
            <span className={`level-tag level-${activeEntry.topic.level.toLowerCase()}`}>
              {activeEntry.topic.level}
            </span>
            <span>{activeEntry.topic.title}</span>
          </div>

          <button
            type="button"
            className={`complete-toggle-btn ${isCompleted ? "completed" : ""}`}
            onClick={() => onToggleLessonComplete(activeEntry.lesson.id)}
          >
            {isCompleted ? <CircleCheck size={17} /> : <Circle size={17} />}
            <span>{isCompleted ? "Completed" : "Mark as Complete"}</span>
          </button>
        </div>

        <h2>{activeEntry.lesson.title}</h2>
        <p className="lesson-summary">{activeEntry.lesson.summary}</p>

        <div className="lesson-explanation">
          <h4>Easy Notes</h4>
          <p>{activeEntry.lesson.explanation}</p>
        </div>

        <div className="code-panel">
          <div className="code-panel-header">
            <span>example.py</span>
            <div className="code-panel-actions">
              <button type="button" onClick={handleCopyCode}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
              <button
                type="button"
                className="run-code-btn"
                onClick={() => setShowOutput((prev) => !prev)}
              >
                <Play size={15} />
                <span>{showOutput ? "Hide Output" : "Run Example"}</span>
              </button>
            </div>
          </div>

          <pre className="code-block">
            <code>{activeEntry.lesson.codeExample}</code>
          </pre>

          {showOutput && (
            <div className="console-output">
              <div className="console-label">Expected Console Output</div>
              <pre>{activeEntry.lesson.expectedOutput}</pre>
            </div>
          )}
        </div>

        <div className="takeaways-box">
          <h4>Remember These Simple Points</h4>
          <ul>
            {activeEntry.lesson.keyTakeaways.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="lesson-footer-nav">
          <button
            type="button"
            className="nav-step-btn"
            disabled={!prevEntry}
            onClick={() =>
              prevEntry && onSelectLesson(prevEntry.topic.id, prevEntry.lesson.id)
            }
          >
            <ChevronLeft size={16} /> Previous Lesson
          </button>

          <button
            type="button"
            className="quiz-shortcut-btn"
            onClick={() => onStartModuleQuiz(activeEntry.topic.id)}
          >
            <Brain size={16} /> Practice {activeEntry.topic.title} Quiz
          </button>

          <button
            type="button"
            className="nav-step-btn primary"
            disabled={!nextEntry}
            onClick={() =>
              nextEntry && onSelectLesson(nextEntry.topic.id, nextEntry.lesson.id)
            }
          >
            Next Lesson <ChevronRight size={16} />
          </button>
        </div>
      </article>
    </section>
  );
}

export default Lessons;
