import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import { Code } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ProgressProvider, useProgress } from "./context/ProgressContext";
import { ProfileProvider, useProfile } from "./context/ProfileContext";
import { ThemeProvider } from "./context/ThemeContext";
import pythonTopics from "./data/pythonTopics";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import Lessons from "./pages/Lessons";
import Quiz from "./pages/Quiz";
import Tasks from "./pages/Tasks";
import Debugging from "./pages/Debugging";
import Progress from "./pages/Progress";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import "./App.css";

function WorkspaceApp() {
  const { currentUser, logout } = useAuth();
  const { profile, retryProfile } = useProfile();
  const {
    progress,
    progressLoading,
    progressError,
    retryProgress,
    toggleLessonComplete,
    recordLastVisitedLesson,
    saveQuizResult,
    markTaskSolved,
    markDebugSolved,
    resetProgress
  } = useProgress();
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState(pythonTopics[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState(
    pythonTopics[0].lessons[0].id
  );

  useEffect(() => {
    if (progress.lastVisitedLesson) {
      setSelectedTopicId(progress.lastVisitedLesson.topicId);
      setSelectedLessonId(progress.lastVisitedLesson.lessonId);
    } else {
      setSelectedTopicId(pythonTopics[0].id);
      setSelectedLessonId(pythonTopics[0].lessons[0].id);
    }
  }, [currentUser, progress.lastVisitedLesson]);

  if (progressLoading) {
    return (
      <div className="auth-shell">
        <div className="auth-loading-card" role="status" aria-live="polite">
          <div className="brand-badge">
            <Code size={20} />
          </div>
          <p>Loading your PyStudy progress...</p>
        </div>
      </div>
    );
  }

  const totalLessons = pythonTopics.reduce(
    (sum, topic) => sum + topic.lessons.length,
    0
  );
  const overallProgress = progress.lessonProgressPercentage;

  const handleOpenTopic = (topicId) => {
    const topic = pythonTopics.find((t) => t.id === topicId) || pythonTopics[0];
    setSelectedTopicId(topic.id);
    setSelectedLessonId(topic.lessons[0].id);
    recordLastVisitedLesson(topic.id, topic.lessons[0].id);
    setActivePage("Lessons");
  };

  const handleOpenLesson = (topicId, lessonId) => {
    setSelectedTopicId(topicId);
    setSelectedLessonId(lessonId);
    recordLastVisitedLesson(topicId, lessonId);
    setActivePage("Lessons");
  };

  const handleStartModuleQuiz = (topicId) => {
    setSelectedTopicId(topicId);
    setActivePage("Quiz");
  };

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return (
          <Dashboard
            topics={pythonTopics}
            completedLessonIds={progress.completedLessonIds}
            quizResults={progress.quizResults}
            completedTaskIds={progress.completedTaskIds}
            solvedDebugIds={progress.solvedDebugIds}
            searchQuery={searchQuery}
            onOpenTopic={handleOpenTopic}
            onNavigate={setActivePage}
          />
        );
      case "Python Roadmap":
        return (
          <Roadmap
            topics={pythonTopics}
            completedLessonIds={progress.completedLessonIds}
            quizResults={progress.quizResults}
            completedTaskIds={progress.completedTaskIds}
            solvedDebugIds={progress.solvedDebugIds}
            onOpenLesson={handleOpenLesson}
          />
        );
      case "Lessons":
        return (
          <Lessons
            topics={pythonTopics}
            selectedTopicId={selectedTopicId}
            selectedLessonId={selectedLessonId}
            onSelectLesson={(topicId, lessonId) => {
              setSelectedTopicId(topicId);
              setSelectedLessonId(lessonId);
              recordLastVisitedLesson(topicId, lessonId);
            }}
            completedLessonIds={progress.completedLessonIds}
            onToggleLessonComplete={toggleLessonComplete}
            searchQuery={searchQuery}
            onStartModuleQuiz={handleStartModuleQuiz}
          />
        );
      case "Quiz":
        return (
          <Quiz
            topics={pythonTopics}
            selectedTopicId={selectedTopicId}
            quizResults={progress.quizResults}
            onSaveQuizResult={saveQuizResult}
          />
        );
      case "Tasks":
        return (
          <Tasks
            topics={pythonTopics}
            completedTaskIds={progress.completedTaskIds}
            onMarkTaskSolved={markTaskSolved}
          />
        );
      case "Debugging":
        return (
          <Debugging
            topics={pythonTopics}
            solvedDebugIds={progress.solvedDebugIds}
            onMarkDebugSolved={markDebugSolved}
          />
        );
      case "Progress":
        return (
          <Progress
            topics={pythonTopics}
            completedLessonIds={progress.completedLessonIds}
            quizResults={progress.quizResults}
            completedTaskIds={progress.completedTaskIds}
            solvedDebugIds={progress.solvedDebugIds}
            onResetProgress={resetProgress}
            onOpenLesson={handleOpenLesson}
          />
        );
      case "Settings":
        return <Settings onLogout={handleLogout} />;
      default:
        return null;
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      // Auth state listener handles session cleanup
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
        overallProgress={overallProgress}
        userEmail={currentUser && currentUser.email}
        onLogout={handleLogout}
      />

      <main className="main-content">
        <Header
          activePage={activePage}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          overallProgress={overallProgress}
          completedLessonsCount={progress.completedLessonIds.length}
          totalLessonsCount={totalLessons}
          onNavigate={setActivePage}
          userEmail={profile.email || (currentUser && currentUser.email)}
          displayName={profile.displayName}
          photoUrl={profile.photoUrl}
          onLogout={handleLogout}
        />
        {progressError && (
          <div className="feedback-banner error banner-with-action" role="alert">
            <span>{progressError}</span>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                retryProgress();
                retryProfile();
              }}
            >
              Retry
            </button>
          </div>
        )}
        <div className="page-transition" key={activePage}>
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export function AppRoutes() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProfileProvider>
          <ProgressProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route
                path="/*"
                element={
                  <ProtectedRoute>
                    <WorkspaceApp />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </ProgressProvider>
        </ProfileProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
