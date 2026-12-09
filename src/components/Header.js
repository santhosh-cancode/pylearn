import React, { useState } from "react";
import {
  Search,
  Bell,
  Sparkles,
  Settings,
  User,
  LogOut,
  Sun,
  Moon
} from "lucide-react";
import UserAvatar from "./UserAvatar";
import { useTheme } from "../context/ThemeContext";

function Header({
  activePage,
  searchQuery,
  setSearchQuery,
  overallProgress,
  completedLessonsCount,
  totalLessonsCount,
  onNavigate,
  userEmail,
  displayName,
  photoUrl,
  onLogout
}) {
  const [showTips, setShowTips] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  const resolvedName = displayName || "PyLearn Student";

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

        <button
          type="button"
          className={`icon-button ${activePage === "Settings" ? "active-icon" : ""}`}
          aria-label="Open settings"
          onClick={() => {
            setShowTips(false);
            setShowProfileMenu(false);
            onNavigate("Settings");
          }}
        >
          <Settings size={19} />
        </button>

        <div className="notification-wrapper">
          <button
            type="button"
            className="icon-button"
            aria-label="Study reminders"
            aria-expanded={showTips}
            onClick={() => {
              setShowProfileMenu(false);
              setShowTips((prev) => !prev);
            }}
          >
            <Bell size={19} />
            {completedLessonsCount < totalLessonsCount && (
              <span className="notification-dot" />
            )}
          </button>

          {showTips && (
            <div
              className="notification-popover"
              role="dialog"
              aria-label="Study status"
            >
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

        <div className="profile-menu-wrapper">
          <button
            type="button"
            className="avatar-button"
            aria-label="Open profile menu"
            aria-expanded={showProfileMenu}
            title={userEmail || "Student Profile"}
            onClick={() => {
              setShowTips(false);
              setShowProfileMenu((prev) => !prev);
            }}
          >
            <UserAvatar
              displayName={displayName}
              email={userEmail}
              photoUrl={photoUrl}
            />
          </button>

          {showProfileMenu && (
            <div
              className="profile-popover"
              role="dialog"
              aria-label="Student profile menu"
            >
              <div className="profile-popover-header">
                <UserAvatar
                  displayName={displayName}
                  email={userEmail}
                  photoUrl={photoUrl}
                />
                <div className="profile-popover-meta">
                  <strong>{resolvedName}</strong>
                  <span>{userEmail || ""}</span>
                </div>
              </div>

              <div className="profile-popover-actions">
                <button
                  type="button"
                  className="profile-menu-item"
                  onClick={() => {
                    setShowProfileMenu(false);
                    onNavigate("Settings");
                  }}
                >
                  <User size={16} />
                  <span>Profile</span>
                </button>

                <button
                  type="button"
                  className="profile-menu-item"
                  onClick={() => {
                    setShowProfileMenu(false);
                    onNavigate("Settings");
                  }}
                >
                  <Settings size={16} />
                  <span>Settings</span>
                </button>

                <button
                  type="button"
                  className="profile-menu-item"
                  onClick={toggleTheme}
                >
                  {isDark ? <Sun size={16} /> : <Moon size={16} />}
                  <span>{isDark ? "Light Mode" : "Dark Mode"}</span>
                </button>

                {onLogout && (
                  <button
                    type="button"
                    className="profile-menu-item danger"
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
