import React, { useEffect, useRef, useState } from "react";
import {
  Camera,
  LogOut,
  Moon,
  Save,
  Sun,
  User,
  X
} from "lucide-react";
import UserAvatar from "../components/UserAvatar";
import { useProfile } from "../context/ProfileContext";
import { useTheme } from "../context/ThemeContext";

function Settings({ onLogout }) {
  const {
    profile,
    profileLoading,
    profileSaving,
    profileError,
    updateDisplayName,
    uploadProfilePicture,
    removeProfilePicture
  } = useProfile();
  const { theme, isDark, setTheme, toggleTheme } = useTheme();

  const [displayName, setDisplayName] = useState(profile.displayName || "");
  const [statusMessage, setStatusMessage] = useState("");
  const [localError, setLocalError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    setDisplayName(profile.displayName || "");
  }, [profile.displayName]);

  const handleSaveName = async (e) => {
    e.preventDefault();
    setStatusMessage("");
    setLocalError("");

    try {
      await updateDisplayName(displayName);
      setStatusMessage("Display name updated successfully.");
    } catch (err) {
      setLocalError(err.message || "Could not update display name.");
    }
  };

  const handleFileChange = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = "";
    if (!file) return;

    setStatusMessage("");
    setLocalError("");
    try {
      await uploadProfilePicture(file);
      setStatusMessage("Profile picture updated.");
    } catch (err) {
      setLocalError(err.message || "Could not upload profile picture.");
    }
  };

  const handleRemovePhoto = async () => {
    setStatusMessage("");
    setLocalError("");
    try {
      await removeProfilePicture();
      setStatusMessage("Profile picture removed.");
    } catch (err) {
      setLocalError(err.message || "Could not remove profile picture.");
    }
  };

  const activeError = localError || profileError;

  return (
    <section className="page-section">
      <div className="section-header-row">
        <div>
          <h2>Profile &amp; Settings</h2>
          <p className="page-description">
            Manage your student profile details, picture, and workspace appearance.
          </p>
        </div>
      </div>

      {activeError && (
        <div className="feedback-banner error" role="alert">
          {activeError}
        </div>
      )}

      {statusMessage && (
        <div className="feedback-banner success" role="status">
          {statusMessage}
        </div>
      )}

      <div className="settings-grid">
        <article className="settings-card">
          <div className="settings-card-header">
            <div className="stat-icon purple">
              <User size={20} />
            </div>
            <div>
              <h3>Profile</h3>
              <p>Update your name, avatar picture, and account session.</p>
            </div>
          </div>

          <div className="profile-photo-row">
            <UserAvatar
              displayName={profile.displayName}
              email={profile.email}
              photoUrl={profile.photoUrl}
              sizeClass="avatar-lg"
            />

            <div className="profile-photo-actions">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                aria-label="Upload profile picture"
                className="sr-only-input"
                onChange={handleFileChange}
                disabled={profileSaving || profileLoading}
              />
              <div className="profile-photo-buttons">
                <button
                  type="button"
                  className="secondary-btn"
                  disabled={profileSaving || profileLoading}
                  onClick={() =>
                    fileInputRef.current && fileInputRef.current.click()
                  }
                >
                  <Camera size={15} />
                  <span>
                    {profileSaving ? "Saving..." : "Upload Picture"}
                  </span>
                </button>

                {profile.photoUrl && (
                  <button
                    type="button"
                    className="secondary-btn"
                    disabled={profileSaving || profileLoading}
                    onClick={handleRemovePhoto}
                  >
                    <X size={15} />
                    <span>Remove</span>
                  </button>
                )}
              </div>
              <small className="muted-text">
                PNG, JPG, GIF, or WebP up to 5 MB. Saved privately for your account.
              </small>
            </div>
          </div>

          <form className="settings-form" onSubmit={handleSaveName}>
            <label className="auth-field">
              <span>Display Name</span>
              <div className="auth-input-wrap">
                <User size={16} />
                <input
                  type="text"
                  name="displayName"
                  placeholder="Enter your name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  disabled={profileSaving || profileLoading}
                />
              </div>
            </label>

            <label className="auth-field">
              <span>Email Address</span>
              <div className="auth-input-wrap readonly">
                <input
                  type="email"
                  value={profile.email || ""}
                  readOnly
                  aria-label="Student email address"
                />
              </div>
            </label>

            <div className="settings-form-actions">
              <button
                type="submit"
                className="primary-cta"
                disabled={profileSaving || profileLoading}
              >
                <Save size={16} />
                <span>{profileSaving ? "Saving..." : "Save Profile"}</span>
              </button>

              {onLogout && (
                <button
                  type="button"
                  className="logout-button inline-logout"
                  onClick={onLogout}
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              )}
            </div>
          </form>
        </article>

        <article className="settings-card">
          <div className="settings-card-header">
            <div className="stat-icon blue">
              {isDark ? <Moon size={20} /> : <Sun size={20} />}
            </div>
            <div>
              <h3>Appearance</h3>
              <p>Switch between Light Mode and Dark Mode across PyStudy.</p>
            </div>
          </div>

          <div className="theme-toggle-row">
            <div>
              <strong>Dark Mode</strong>
              <p className="muted-text">
                Current theme: {theme === "dark" ? "Dark" : "Light"}
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label="Toggle dark mode"
              className={`theme-switch ${isDark ? "checked" : ""}`}
              onClick={toggleTheme}
            >
              <span className="theme-switch-thumb" />
            </button>
          </div>

          <div className="theme-options-grid">
            <button
              type="button"
              className={`theme-option-card ${theme === "light" ? "active" : ""}`}
              onClick={() => setTheme("light")}
            >
              <Sun size={20} />
              <div>
                <strong>Light Mode</strong>
                <span>Bright workspace for daytime study</span>
              </div>
            </button>

            <button
              type="button"
              className={`theme-option-card ${theme === "dark" ? "active" : ""}`}
              onClick={() => setTheme("dark")}
            >
              <Moon size={20} />
              <div>
                <strong>Dark Mode</strong>
                <span>Low-glare palette for evening coding</span>
              </div>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Settings;
