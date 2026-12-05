import React, { useState } from "react";
import {
  CircleCheck,
  Lightbulb,
  Play,
  RotateCcw,
  Eye,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

function Tasks({ topics, completedTaskIds, onMarkTaskSolved }) {
  const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);
  const [taskIndex, setTaskIndex] = useState(0);
  const [codeByTask, setCodeByTask] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const activeTopic =
    topics.find((t) => t.id === selectedTopicId) || topics[0];
  const tasks = activeTopic.tasks;
  const task = tasks[taskIndex] || tasks[0];
  const currentCode =
    codeByTask[task.id] !== undefined ? codeByTask[task.id] : task.starterCode;
  const isSolved = completedTaskIds.includes(task.id);

  const handleSelectTopic = (topicId) => {
    setSelectedTopicId(topicId);
    setTaskIndex(0);
    setShowHint(false);
    setShowSolution(false);
    setFeedback(null);
  };

  const handleSelectTaskIndex = (idx) => {
    setTaskIndex(idx);
    setShowHint(false);
    setShowSolution(false);
    setFeedback(null);
  };

  const handleCheckSolution = () => {
    const trimmed = currentCode.trim();
    if (!trimmed || /\bpass\b/.test(trimmed)) {
      setFeedback({
        ok: false,
        message:
          "Replace the `pass` placeholder with your code before checking."
      });
      return;
    }

    const missing = task.requiredPatterns.filter(
      (pattern) => !currentCode.includes(pattern)
    );

    if (missing.length > 0) {
      setFeedback({
        ok: false,
        message: `Almost there! Your code is missing expected Python part(s): ${missing.join(
          ", "
        )}`
      });
      return;
    }

    onMarkTaskSolved(task.id);
    setFeedback({
      ok: true,
      message: `Great work! Structure check passed. Expected output: ${task.expectedOutput}`
    });
  };

  return (
    <section className="page-section">
      <h2>Hands-On Coding Tasks</h2>
      <p className="page-description">
        Pick a topic and practice 10 simple Python coding tasks per topic.
      </p>

      <div className="pill-tabs" role="tablist" aria-label="Task topics">
        {topics.map((topic) => {
          const solvedCount = topic.tasks.filter((t) =>
            completedTaskIds.includes(t.id)
          ).length;
          const isActive = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`pill-tab ${isActive ? "active" : ""}`}
              onClick={() => handleSelectTopic(topic.id)}
            >
              <span>{topic.title}</span>
              <span className="tab-score-badge">
                {solvedCount}/{topic.tasks.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="challenge-stepper" aria-label="Task selector">
        <div className="challenge-numbers">
          {tasks.map((item, idx) => {
            const solved = completedTaskIds.includes(item.id);
            const isCurrent = idx === taskIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Task ${idx + 1}: ${item.title}`}
                className={`step-num-btn ${isCurrent ? "active" : ""} ${
                  solved ? "done" : ""
                }`}
                onClick={() => handleSelectTaskIndex(idx)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        <span className="challenge-counter">
          Task {taskIndex + 1} of {tasks.length}
        </span>
      </div>

      <div className="task-workspace">
        <div className="task-prompt-card">
          <div className="task-header-meta">
            <span className="level-tag">{task.difficulty}</span>
            {isSolved && (
              <span className="solved-pill">
                <CircleCheck size={15} /> Solved
              </span>
            )}
          </div>

          <h3>{task.title}</h3>
          <p>{task.prompt}</p>

          <div className="expected-box">
            <span>Expected Output</span>
            <code>{task.expectedOutput}</code>
          </div>

          <div className="task-helper-buttons">
            <button
              type="button"
              className="secondary-btn"
              onClick={() => setShowHint((prev) => !prev)}
            >
              <Lightbulb size={15} /> {showHint ? "Hide Hint" : "Show Hint"}
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={() => setShowSolution((prev) => !prev)}
            >
              <Eye size={15} /> {showSolution ? "Hide Solution" : "View Solution"}
            </button>
          </div>

          {showHint && (
            <div className="hint-box">
              <strong>Hint:</strong> {task.hint}
            </div>
          )}

          {showSolution && (
            <div className="solution-box">
              <strong>Reference Solution:</strong>
              <pre>
                <code>{task.solutionCode}</code>
              </pre>
            </div>
          )}
        </div>

        <div className="task-editor-card">
          <div className="code-panel-header">
            <span>practice.py</span>
            <button
              type="button"
              onClick={() => {
                setCodeByTask((prev) => ({
                  ...prev,
                  [task.id]: task.starterCode
                }));
                setFeedback(null);
              }}
            >
              <RotateCcw size={14} /> Reset
            </button>
          </div>

          <textarea
            aria-label="Python code editor"
            className="code-editor-textarea"
            spellCheck={false}
            value={currentCode}
            onChange={(e) =>
              setCodeByTask((prev) => ({ ...prev, [task.id]: e.target.value }))
            }
          />

          {feedback && (
            <div className={`feedback-banner ${feedback.ok ? "success" : "error"}`}>
              {feedback.message}
            </div>
          )}

          <div className="task-editor-actions space-between">
            <div className="stepper-nav-group">
              <button
                type="button"
                className="secondary-btn"
                disabled={taskIndex === 0}
                onClick={() => handleSelectTaskIndex(taskIndex - 1)}
              >
                <ChevronLeft size={15} /> Previous
              </button>
              <button
                type="button"
                className="secondary-btn"
                disabled={taskIndex + 1 >= tasks.length}
                onClick={() => handleSelectTaskIndex(taskIndex + 1)}
              >
                Next <ChevronRight size={15} />
              </button>
            </div>

            <button
              type="button"
              className="primary-cta"
              onClick={handleCheckSolution}
            >
              <Play size={15} /> Check Solution
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Tasks;
