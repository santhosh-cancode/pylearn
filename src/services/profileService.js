import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../firebase";
import {
  assertActiveUserUid,
  safeGetDoc,
  safeWriteOp
} from "./firestoreHelpers";

const MAX_INPUT_BYTES = 5 * 1024 * 1024;
const AVATAR_MAX_DIMENSION = 240;

export function buildEmptyProfile() {
  return {
    uid: "",
    displayName: "",
    email: "",
    photoUrl: "",
    updatedAt: ""
  };
}

export async function loadUserProfile(user) {
  if (!user || !user.uid) {
    return buildEmptyProfile();
  }

  assertActiveUserUid(user.uid);

  const baseProfile = {
    uid: user.uid,
    displayName: user.displayName || "",
    email: user.email || "",
    photoUrl: user.photoURL || "",
    updatedAt: ""
  };

  if (!db) {
    return baseProfile;
  }

  const userRef = doc(db, "users", user.uid);
  const snap = await safeGetDoc(userRef);

  if (!snap.exists()) {
    await safeWriteOp(() =>
      setDoc(
        userRef,
        {
          uid: user.uid,
          email: baseProfile.email,
          displayName: baseProfile.displayName,
          photoDataUrl: baseProfile.photoUrl,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      )
    );
    return baseProfile;
  }

  const data = snap.data() || {};
  return {
    uid: user.uid,
    displayName: data.displayName || baseProfile.displayName || "",
    email: data.email || baseProfile.email || "",
    photoUrl: data.photoDataUrl || data.photoURL || baseProfile.photoUrl || "",
    updatedAt: data.updatedAt || ""
  };
}

export async function saveUserDisplayName(user, displayName) {
  if (!user || !user.uid) {
    throw new Error("You must be logged in to update your profile.");
  }
  assertActiveUserUid(user.uid);

  const trimmedName = String(displayName || "").trim();
  if (!trimmedName) {
    throw new Error("Please enter a display name.");
  }

  if (trimmedName.length > 50) {
    throw new Error("Display name must be 50 characters or fewer.");
  }

  if (auth && auth.currentUser) {
    await updateProfile(auth.currentUser, { displayName: trimmedName });
  }

  if (db) {
    const userRef = doc(db, "users", user.uid);
    await safeWriteOp(() =>
      setDoc(
        userRef,
        {
          uid: user.uid,
          email: user.email || "",
          displayName: trimmedName,
          updatedAt: serverTimestamp()
        },
        { merge: true }
      )
    );
  }

  return trimmedName;
}

export function compressImageFile(file) {
  if (!file) {
    return Promise.reject(new Error("Please select an image file."));
  }

  if (!file.type || !file.type.startsWith("image/")) {
    return Promise.reject(
      new Error("Please select a valid image file (PNG, JPG, GIF, or WebP).")
    );
  }

  if (file.size > MAX_INPUT_BYTES) {
    return Promise.reject(
      new Error("Image is too large. Please choose a file under 5 MB.")
    );
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      const probeCanvas =
        typeof document !== "undefined"
          ? document.createElement("canvas")
          : null;
      const canDraw =
        probeCanvas &&
        typeof probeCanvas.getContext === "function" &&
        Boolean(probeCanvas.getContext("2d"));

      if (typeof Image === "undefined" || !canDraw) {
        resolve(dataUrl);
        return;
      }

      let settled = false;
      const finish = (resultUrl) => {
        if (settled) return;
        settled = true;
        resolve(resultUrl);
      };

      const fallbackTimer = setTimeout(() => finish(dataUrl), 3000);
      const img = new Image();
      img.onerror = () => {
        clearTimeout(fallbackTimer);
        finish(dataUrl);
      };
      img.onload = () => {
        clearTimeout(fallbackTimer);
        try {
          const ctx = probeCanvas.getContext("2d");
          if (!ctx || !img.width || !img.height) {
            finish(dataUrl);
            return;
          }

          const scale = Math.min(
            1,
            AVATAR_MAX_DIMENSION / Math.max(img.width, img.height)
          );
          probeCanvas.width = Math.max(1, Math.round(img.width * scale));
          probeCanvas.height = Math.max(1, Math.round(img.height * scale));
          ctx.drawImage(img, 0, 0, probeCanvas.width, probeCanvas.height);

          const compressed = probeCanvas.toDataURL("image/jpeg", 0.82);
          finish(compressed || dataUrl);
        } catch {
          finish(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export async function saveUserPhoto(user, photoDataUrl) {
  if (!user || !user.uid) {
    throw new Error("You must be logged in to update your profile picture.");
  }
  assertActiveUserUid(user.uid);

  if (db) {
    const userRef = doc(db, "users", user.uid);
    await safeWriteOp(() =>
      setDoc(
        userRef,
        {
          uid: user.uid,
          email: user.email || "",
          photoDataUrl: photoDataUrl || "",
          updatedAt: serverTimestamp()
        },
        { merge: true }
      )
    );
  }

  return photoDataUrl || "";
}
