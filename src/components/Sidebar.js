import React, { useState } from "react";
import {
  LayoutDashboard,
  Map,
  BookOpen,
  Brain,
  SquareCheck,
  Bug,
  TrendingUp,
  Code,
  Menu,
  X,
  LogOut
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Python Roadmap", icon: Map },
  { label: "Lessons", icon: BookOpen },
  { label: "Quiz", icon: Brain },
  { label: "Tasks", icon: SquareCheck },
  { label: "Debugging", icon: Bug },
  { label: "Progress", icon: TrendingUp }
];

function Sidebar({
  activePage,
  setActivePage,
  overallProgress = 0,
  userEmail,
  onLogout
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectPage = (label) => {
    setActivePage(label);
    setMobileOpen(false);
  };

  return (
    <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
      <div className="sidebar-top-row">
        <div className="sidebar-brand">
          <div className="brand-badge">
            <Code size={20} />
          </div>
          <div>
            <h1>PyStudy</h1>
            <span>Interactive Python Lab</span>
          </div>
        </div>

        <div className="mobile-controls">
          <span className="mobile-progress-pill">{overallProgress}%</span>
          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {NAV_ITEMS.map(({ label, icon: Icon }) => {
          const isActive = activePage === label;
          return (
            <button
              key={label}
              type="button"
              className={`nav-item ${isActive ? "active" : ""}`}
              onClick={() => handleSelectPage(label)}
            >
              <Icon size={18} />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-progress-card">
          <div className="topic-progress-meta">
            <span>Course Progress</span>
            <strong>{overallProgress}%</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {onLogout && (
          <button
            type="button"
            className="logout-button"
            onClick={() => {
              setMobileOpen(false);
              onLogout();
            }}
          >
            <LogOut size={17} />
            <span>Logout</span>
          </button>
        )}

        {userEmail && (
          <p className="sidebar-user-email" title={userEmail}>
            {userEmail}
          </p>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
