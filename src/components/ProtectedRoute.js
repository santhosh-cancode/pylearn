import React from "react";
import { Navigate } from "react-router-dom";
import { Code } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function ProtectedRoute({ children }) {
  const { currentUser, authLoading } = useAuth();

  if (authLoading) {
    return (
      <div className="auth-shell">
        <div className="auth-loading-card" role="status" aria-live="polite">
          <div className="brand-badge">
            <Code size={20} />
          </div>
          <p>Checking your PyStudy session...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default ProtectedRoute;
