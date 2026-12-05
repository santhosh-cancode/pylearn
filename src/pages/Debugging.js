import React, { useState } from "react";
import { Bug, CircleCheck, ChevronLeft, ChevronRight } from "lucide-react";

function Debugging({ topics, solvedDebugIds, onMarkDebugSolved }) {
  const [selectedTopicId, setSelectedTopicId] = useState(topics[0].id);
  const [debugIndex, setDebugIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);

  const activeTopic =
    topics.find((t) => t.id === selectedTopicId) || topics[0];
  const challenges = activeTopic.debugs;
  const challenge = challenges[debugIndex] || challenges[0];
  const isSolved = solvedDebugIds.includes(challenge.id);

  const handleSelectTopic = (topicId) => {
    setSelectedTopicId(topicId);
    setDebugIndex(0);
    setSelectedOption(null);
  };

  const handleSelectDebugIndex = (idx) => {
    setDebugIndex(idx);
    setSelectedOption(null);
  };

  const handlePickFix = (idx) => {
    setSelectedOption(idx);
    if (idx === challenge.correctIndex) {
      onMarkDebugSolved(challenge.id);
    }
  };

  return (
    <section className="page-section">
      <h2>Python Debugging Lab</h2>
      <p className="page-description">
        Pick a topic and solve 10 beginner debugging challenges per topic.
      </p>

      <div className="pill-tabs" role="tablist" aria-label="Debugging topics">
        {topics.map((topic) => {
          const solvedCount = topic.debugs.filter((d) =>
            solvedDebugIds.includes(d.id)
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
                {solvedCount}/{topic.debugs.length}
              </span>
            </button>
          );
        })}
      </div>

      <div className="challenge-stepper" aria-label="Debugging challenge selector">
        <div className="challenge-numbers">
          {challenges.map((item, idx) => {
            const solved = solvedDebugIds.includes(item.id);
            const isCurrent = idx === debugIndex;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Debug ${idx + 1}: ${item.title}`}
                className={`step-num-btn ${isCurrent ? "active" : ""} ${
                  solved ? "done" : ""
                }`}
                onClick={() => handleSelectDebugIndex(idx)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
        <span className="challenge-counter">
          Challenge {debugIndex + 1} of {challenges.length}
        </span>
      </div>

      <div className="debug-card">
        <div className="task-header-meta">
          <span className="debug-badge">
            <Bug size={14} /> {activeTopic.title}
          </span>
          {isSolved && (
            <span className="solved-pill">
              <CircleCheck size={15} /> Fixed
            </span>
          )}
        </div>

        <h3>{challenge.title}</h3>

        <div className="debug-panels">
          <div className="code-panel">
            <div className="code-panel-header">
              <span>buggy_script.py</span>
            </div>
            <pre className="code-block">
              <code>{challenge.buggyCode}</code>
            </pre>
            <div className="traceback-box">{challenge.errorMessage}</div>
          </div>

          <div className="debug-diagnosis">
            <h4>{challenge.question}</h4>
            <div className="quiz-options">
              {challenge.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === challenge.correctIndex;
                let stateClass = "";
                if (selectedOption !== null) {
                  if (isCorrect && isSelected) stateClass = "correct";
                  else if (isSelected) stateClass = "incorrect";
                }

                return (
                  <button
                    key={option}
                    type="button"
                    className={`quiz-option ${stateClass}`}
                    onClick={() => handlePickFix(idx)}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div
                className={`feedback-banner ${
                  selectedOption === challenge.correctIndex
                    ? "success"
                    : "error"
                }`}
              >
                <strong>
                  {selectedOption === challenge.correctIndex
                    ? "Spot on!"
                    : "Try another option."}
                </strong>{" "}
                {challenge.explanation}
              </div>
            )}

            {(selectedOption === challenge.correctIndex || isSolved) && (
              <div className="solution-box">
                <strong>Fixed Code:</strong>
                <pre>
                  <code>{challenge.fixedCode}</code>
                </pre>
              </div>
            )}
          </div>
        </div>

        <div className="lesson-footer-nav" style={{ marginTop: "18px" }}>
          <button
            type="button"
            className="nav-step-btn"
            disabled={debugIndex === 0}
            onClick={() => handleSelectDebugIndex(debugIndex - 1)}
          >
            <ChevronLeft size={16} /> Previous Challenge
          </button>

          <button
            type="button"
            className="nav-step-btn primary"
            disabled={debugIndex + 1 >= challenges.length}
            onClick={() => handleSelectDebugIndex(debugIndex + 1)}
          >
            Next Challenge <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Debugging;
