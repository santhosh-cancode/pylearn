import React, { useEffect, useState } from "react";
import { CircleCheck, RotateCcw, Award } from "lucide-react";

function Quiz({ topics, selectedTopicId, quizResults, onSaveQuizResult }) {
  const [activeTopicId, setActiveTopicId] = useState(
    selectedTopicId || topics[0].id
  );
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (selectedTopicId) {
      setActiveTopicId(selectedTopicId);
      setQuestionIndex(0);
      setSelectedOption(null);
      setScore(0);
      setFinished(false);
    }
  }, [selectedTopicId]);

  const activeTopic =
    topics.find((t) => t.id === activeTopicId) || topics[0];
  const questions = activeTopic.quiz;
  const currentQuestion = questions[questionIndex];

  const resetQuizState = (nextTopicId = activeTopicId) => {
    setActiveTopicId(nextTopicId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (idx) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
      onSaveQuizResult(activeTopic.id, score, questions.length);
    }
  };

  return (
    <section className="page-section">
      <h2>Python Knowledge Quizzes</h2>
      <p className="page-description">
        Pick a module below to test your understanding with instant feedback.
      </p>

      <div className="pill-tabs" role="tablist" aria-label="Quiz modules">
        {topics.map((topic) => {
          const saved = quizResults[topic.id];
          const isActive = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`pill-tab ${isActive ? "active" : ""}`}
              onClick={() => resetQuizState(topic.id)}
            >
              <span>{topic.title}</span>
              {saved && (
                <span className="tab-score-badge">
                  {saved.score}/{saved.total}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="quiz-card">
        {finished ? (
          <div className="quiz-summary">
            <div className="summary-icon">
              <Award size={32} />
            </div>
            <h3>{activeTopic.title} Quiz Complete!</h3>
            <p className="quiz-final-score">
              You scored <strong>{score}</strong> out of{" "}
              <strong>{questions.length}</strong> (
              {Math.round((score / questions.length) * 100)}%)
            </p>
            <button
              type="button"
              className="primary-cta"
              onClick={() => resetQuizState(activeTopic.id)}
            >
              <RotateCcw size={16} /> Retake Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="quiz-header-meta">
              <span>
                Question {questionIndex + 1} of {questions.length}
              </span>
              <span>Score: {score}</span>
            </div>

            <div className="progress-track" style={{ marginBottom: "18px" }}>
              <div
                className="progress-fill"
                style={{
                  width: `${Math.round(((questionIndex + 1) / questions.length) * 100)}%`
                }}
              />
            </div>

            <h3 className="quiz-question">{currentQuestion.question}</h3>

            <div className="quiz-options">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedOption === idx;
                const isCorrect = idx === currentQuestion.correctIndex;
                let stateClass = "";
                if (selectedOption !== null) {
                  if (isCorrect) stateClass = "correct";
                  else if (isSelected) stateClass = "incorrect";
                }

                return (
                  <button
                    key={option}
                    type="button"
                    className={`quiz-option ${stateClass}`}
                    disabled={selectedOption !== null}
                    onClick={() => handleSelectOption(idx)}
                  >
                    <span className="option-letter">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{option}</span>
                    {selectedOption !== null && isCorrect && (
                      <CircleCheck size={18} className="option-check" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div
                className={`feedback-banner ${
                  selectedOption === currentQuestion.correctIndex
                    ? "success"
                    : "error"
                }`}
              >
                <strong>
                  {selectedOption === currentQuestion.correctIndex
                    ? "Correct!"
                    : "Not quite."}
                </strong>{" "}
                {currentQuestion.explanation}
              </div>
            )}

            <div className="quiz-actions">
              <button
                type="button"
                className="primary-cta"
                disabled={selectedOption === null}
                onClick={handleNext}
              >
                {questionIndex + 1 < questions.length
                  ? "Next Question"
                  : "Finish Quiz"}
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Quiz;
