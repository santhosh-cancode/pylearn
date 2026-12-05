import React from "react";
import {
  BookOpen,
  Code,
  Brain,
  Award,
  ArrowUpRight
} from "lucide-react";
import TopicCard from "../components/TopicCard";

function Dashboard({
  topics,
  completedLessonIds,
  quizResults,
  completedTaskIds,
  solvedDebugIds,
  searchQuery,
  onOpenTopic,
  onNavigate
}) {
  const totalLessons = topics.reduce(
    (sum, topic) => sum + topic.lessons.length,
    0
  );
  const completedQuizzes = Object.keys(quizResults).length;
  const practiceSolved = completedTaskIds.length + solvedDebugIds.length;
  const totalPractice = topics.reduce(
    (sum, t) => sum + t.tasks.length + t.debugs.length,
    0
  );

  const query = searchQuery.trim().toLowerCase();
  const filteredTopics = query
    ? topics.filter(
        (topic) =>
          topic.title.toLowerCase().includes(query) ||
          topic.description.toLowerCase().includes(query) ||
          topic.lessons.some((lesson) =>
            lesson.title.toLowerCase().includes(query)
          )
      )
    : topics;

  return (
    <>
      <section className="hero">
        <div>
          <span className="hero-tag">INTERACTIVE PYTHON CURRICULUM</span>
          <h1>
            Learn Python.
            <br />
            Build Real Skills.
          </h1>
          <p>
            Study structured lessons with runnable examples, test yourself with
            quizzes, solve coding tasks, and fix real Python bugs.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => onNavigate("Lessons")}
            >
              {completedLessonIds.length > 0 ? "Continue Learning" : "Start Learning"}{" "}
              <ArrowUpRight size={17} />
            </button>
            <button
              type="button"
              className="secondary-hero-button"
              onClick={() => onNavigate("Quiz")}
            >
              Take a Quiz
            </button>
          </div>
        </div>
        <div className="hero-art">Py</div>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon purple">
            <BookOpen />
          </div>
          <p>Total Modules</p>
          <h2>{topics.length}</h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">
            <Code />
          </div>
          <p>Lessons Completed</p>
          <h2>
            {completedLessonIds.length} / {totalLessons}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">
            <Brain />
          </div>
          <p>Quizzes Completed</p>
          <h2>
            {completedQuizzes} / {topics.length}
          </h2>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">
            <Award />
          </div>
          <p>Practice &amp; Debugs</p>
          <h2>
            {practiceSolved} / {totalPractice}
          </h2>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <p className="welcome-text">YOUR CURRICULUM</p>
          <h2>Python Learning Roadmap</h2>
        </div>
        <span className="module-count">
          {filteredTopics.length} {filteredTopics.length === 1 ? "Module" : "Modules"}
        </span>
      </section>

      {filteredTopics.length === 0 ? (
        <div className="empty-page">
          <h3>No matching topics found</h3>
          <p>Try searching for another keyword like &quot;loops&quot;, &quot;lists&quot;, or &quot;classes&quot;.</p>
        </div>
      ) : (
        <section className="topics-grid">
          {filteredTopics.map((topic, index) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              index={index}
              completedLessonIds={completedLessonIds}
              onExplore={onOpenTopic}
            />
          ))}
        </section>
      )}
    </>
  );
}

export default Dashboard;
