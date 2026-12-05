import React, { useState } from "react";
import { Search, Bell, Sparkles } from "lucide-react";

function Header({
  activePage,
  searchQuery,
  setSearchQuery,
  overallProgress,
  completedLessonsCount,
  totalLessonsCount,
  onNavigate,
  userEmail
}) {
  const [showTips, setShowTips] = useState(false);
  const avatarInitial = userEmail ? userEmail.trim()[0].toUpperCase() : "S";

  return (
    <header className="topbar">
      <div>
        <p className="welcome-text">PYTHON LEARNING WORKSPACE</p>
        <h2>{activePage}</h2>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={17} />
          <input
            type="search"
            aria-label="Search topics and lessons"
            placeholder="Search topics or lessons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="notification-wrapper">
          <button
            type="button"
            className="icon-button"
            aria-label="Study reminders"
            aria-expanded={showTips}
            onClick={() => setShowTips((prev) => !prev)}
          >
            <Bell size={19} />
            {completedLessonsCount < totalLessonsCount && (
              <span className="notification-dot" />
            )}
          </button>

          {showTips && (
            <div className="notification-popover" role="dialog" aria-label="Study status">
              <div className="popover-header">
                <Sparkles size={15} />
                <strong>Study Status</strong>
              </div>
              <p>
                You have completed {completedLessonsCount} of {totalLessonsCount} lessons ({overallProgress}%).
              </p>
              <button
                type="button"
                className="popover-link"
                onClick={() => {
                  setShowTips(false);
                  onNavigate("Progress");
                }}
              >
                View full progress report
              </button>
            </div>
          )}
        </div>

        <div className="avatar" title={userEmail || "Student Profile"}>
          {avatarInitial}
        </div>
      </div>
    </header>
  );
}

export default Header;
