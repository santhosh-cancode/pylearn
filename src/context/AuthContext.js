import React, { createContext, useContext, useEffect, useState } from "react";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";
import { auth, isFirebaseConfigured } from "../firebase";

const AuthContext = createContext(null);

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function mapAuthError(error) {
  const code = error && error.code ? error.code : "";
  switch (code) {
    case "auth/email-already-in-use":
      return "An account with this email already exists. Please log in instead.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/missing-email":
      return "Please enter your registered email address.";
    case "auth/weak-password":
      return "Password is too weak. Please use at least 6 characters.";
    case "auth/user-not-found":
      return "No account found with this email address.";
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Invalid email or password. Please try again.";
    case "auth/too-many-requests":
      return "Too many failed attempts. Please wait a moment and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";
    case "auth/operation-not-allowed":
      return "Email/Password sign-in is not enabled in Firebase Authentication.";
    default:
      return error && error.message
        ? error.message
        : "Authentication failed. Please try again.";
  }
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setAuthLoading(false);
      return undefined;
    }

    let isMounted = true;
    let unsubscribe = () => {};

    Promise.resolve(setPersistence(auth, browserLocalPersistence))
      .catch(() => {})
      .finally(() => {
        if (!isMounted) return;
        unsubscribe = onAuthStateChanged(auth, (user) => {
          if (!isMounted) return;
          setCurrentUser(user);
          setAuthLoading(false);
        });
      });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const ensureConfigured = () => {
    if (!isFirebaseConfigured || !auth) {
      const err = new Error(
        "Firebase is not configured. Copy .env.example to .env.local with your Firebase keys and restart the app."
      );
      err.code = "app/not-configured";
      throw err;
    }
  };

  const register = async (email, password) => {
    ensureConfigured();
    try {
      return await createUserWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      throw new Error(mapAuthError(error));
    }
  };

  const login = async (email, password) => {
    ensureConfigured();
    try {
      return await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (error) {
      throw new Error(mapAuthError(error));
    }
  };

  const resetPassword = async (email) => {
    ensureConfigured();
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (error) {
      throw new Error(mapAuthError(error));
    }
  };

  const logout = async () => {
    try {
      localStorage.removeItem("pystudy_progress_v1");
    } catch {
      // Ignore storage access errors
    }

    if (!auth) {
      setCurrentUser(null);
      return;
    }
    try {
      await signOut(auth);
    } catch (error) {
      throw new Error(mapAuthError(error));
    }
  };

  const value = {
    currentUser,
    authLoading,
    isFirebaseConfigured,
    register,
    login,
    resetPassword,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return ctx;
}
