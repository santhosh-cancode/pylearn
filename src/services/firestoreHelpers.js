import { enableNetwork, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

export function isFirestoreOfflineError(error) {
  if (!error) return false;
  const code = String(error.code || "").toLowerCase();
  const message = String(error.message || "").toLowerCase();
  return (
    code === "unavailable" ||
    code === "firestore/unavailable" ||
    message.includes("client is offline") ||
    message.includes("failed to get document because the client is offline") ||
    message.includes("network error")
  );
}

export function formatFirestoreError(error, fallbackMessage) {
  if (isFirestoreOfflineError(error)) {
    return "Cannot reach Cloud Firestore right now (client is offline). Please check your internet connection and verify Firestore Database is enabled in Firebase Console, then click Retry.";
  }

  if (error && error.code === "permission-denied") {
    return "Permission denied while accessing your Firestore data. Please check that you are logged in and your Firestore security rules are published.";
  }

  return error && error.message ? error.message : fallbackMessage;
}

export function assertActiveUserUid(uid) {
  if (!uid) {
    throw new Error("Cannot access Firestore without an authenticated user UID.");
  }

  if (auth && auth.currentUser && auth.currentUser.uid !== uid) {
    const err = new Error("Authenticated user UID mismatch.");
    err.code = "permission-denied";
    throw err;
  }
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function safeGetDoc(docRef, retries = 2) {
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await getDoc(docRef);
    } catch (error) {
      lastError = error;
      if (!isFirestoreOfflineError(error) || attempt === retries) {
        throw error;
      }

      if (db && typeof enableNetwork === "function") {
        await Promise.resolve(enableNetwork(db)).catch(() => {});
      }
      await wait(300 * (attempt + 1));
    }
  }

  throw lastError;
}

export async function safeWriteOp(operation, retries = 1) {
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (!isFirestoreOfflineError(error) || attempt === retries) {
        throw error;
      }

      if (db && typeof enableNetwork === "function") {
        await Promise.resolve(enableNetwork(db)).catch(() => {});
      }
      await wait(300 * (attempt + 1));
    }
  }

  throw lastError;
}
