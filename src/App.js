import React, { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useNavigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider, useAuth } from "./context/AuthContext";
import pythonTopics from "./data/pythonTopics";
import Dashboard from "./pages/Dashboard";
import Roadmap from "./pages/Roadmap";
import Lessons from "./pages/Lessons";
import Quiz from "./pages/Quiz";
import Tasks from "./pages/Tasks";
import Debugging from "./pages/Debugging";
import Progress from "./pages/Progress";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./App.css";

const STORAGE_KEY = "pystudy_progress_v1";

const DEFAULT_PROGRESS = {
  completedLessonIds: [],
  quizResults: {},
  completedTaskIds: [],
  solvedDebugIds: []
};

function loadInitialProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      quizResults:
        parsed.quizResults && typeof parsed.quizResults === "object"
          ? parsed.quizResults
          : {},
      completedTaskIds: Array.isArray(parsed.completedTaskIds)
        ? parsed.completedTaskIds
        : [],
      solvedDebugIds: Array.isArray(parsed.solvedDebugIds)
        ? parsed.solvedDebugIds
        : []
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function WorkspaceApp() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("Dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState(pythonTopics[0].id);
  const [selectedLessonId, setSelectedLessonId] = useState(
    pythonTopics[0].lessons[0].id
  );
  const [progress, setProgress] = useState(loadInitialProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [progress]);

  const totalLessons = pythonTopics.reduce(
    (sum, topic) => sum + topic.lessons.length,
    0
  );
  const overallProgress =
    totalLessons > 0
      ? Math.round((progress.completedLessonIds.length / totalLessons) * 100)
      : 0;

  const handleOpenTopic = (topicId) => {
    const topic = pythonTopics.find((t) => t.id === topicId) || pythonTopics[0];
    setSelectedTopicId(topic.id);
    setSelectedLessonId(topic.lessons[0].id);
    setActivePage("Lessons");
  };

  const handleOpenLesson = (topicId, lessonId) => {
    setSelectedTopicId(topicId);
    setSelectedLessonId(lessonId);
    setActivePage("Lessons");
  };

  const handleToggleLessonComplete = (lessonId) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return { ...prev, completedLessonIds };
    });
  };

  const handleSaveQuizResult = (topicId, score, total) => {
    setProgress((prev) => ({
      ...prev,
      quizResults: {
        ...prev.quizResults,
        [topicId]: { score, total }
      }
    }));
  };

  const handleMarkTaskSolved = (taskId) => {
    setProgress((prev) =>
      prev.completedTaskIds.includes(taskId)
        ? prev
        : { ...prev, completedTaskIds: [...prev.completedTaskIds, taskId] }
    );
  };

  const handleMarkDebugSolved = (debugId) => {
    setProgress((prev) =>
      prev.solvedDebugIds.includes(debugId)
        ? prev
        : { ...prev, solvedDebugIds: [...prev.solvedDebugIds, debugId] }
    );
  };

  const handleStartModuleQuiz = (topicId) => {
    setSelectedTopicId(topicId);
    setActivePage("Quiz");
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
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
            }}
            completedLessonIds={progress.completedLessonIds}
            onToggleLessonComplete={handleToggleLessonComplete}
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
            onSaveQuizResult={handleSaveQuizResult}
          />
        );
      case "Tasks":
        return (
          <Tasks
            topics={pythonTopics}
            completedTaskIds={progress.completedTaskIds}
            onMarkTaskSolved={handleMarkTaskSolved}
          />
        );
      case "Debugging":
        return (
          <Debugging
            topics={pythonTopics}
            solvedDebugIds={progress.solvedDebugIds}
            onMarkDebugSolved={handleMarkDebugSolved}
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
            onResetProgress={handleResetProgress}
            onOpenLesson={handleOpenLesson}
          />
        );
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
          userEmail={currentUser && currentUser.email}
        />
        <div className="page-transition" key={activePage}>
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export function AppRoutes() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <WorkspaceApp />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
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
