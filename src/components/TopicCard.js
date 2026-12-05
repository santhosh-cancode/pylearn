import React from "react";
import { BookOpen, ArrowUpRight, Clock3 } from "lucide-react";

function TopicCard({ topic, index, completedLessonIds, onExplore }) {
  const completedCount = topic.lessons.filter((lesson) =>
    completedLessonIds.includes(lesson.id)
  ).length;
  const totalCount = topic.lessons.length;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <article className="topic-card">
      <div className="topic-card-top">
        <span className="topic-number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className={`level-tag level-${topic.level.toLowerCase()}`}>
          {topic.level}
        </span>
      </div>

      <h3>{topic.title}</h3>
      <p>{topic.description}</p>

      <div className="topic-progress">
        <div className="topic-progress-meta">
          <span>
            {completedCount}/{totalCount} completed
          </span>
          <span>{percent}%</span>
        </div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percent}%` }} />
        </div>
      </div>

      <div className="topic-footer">
        <span className="topic-meta-group">
          <span>
            <BookOpen size={15} /> {totalCount} Lessons
          </span>
          <span>
            <Clock3 size={14} /> {topic.estimatedTime}
          </span>
        </span>
        <button type="button" onClick={() => onExplore(topic.id)}>
          {completedCount > 0 ? "Continue" : "Explore"} <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}

export default TopicCard;
