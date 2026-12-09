import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
} from "react";
import { useAuth } from "./AuthContext";
import { formatFirestoreError } from "../services/firestoreHelpers";
import {
  buildEmptyProfile,
  compressImageFile,
  loadUserProfile,
  saveUserDisplayName,
  saveUserPhoto
} from "../services/profileService";

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const { currentUser, authLoading } = useAuth();
  const [profile, setProfile] = useState(buildEmptyProfile);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileError, setProfileError] = useState("");
  const [reloadNonce, setReloadNonce] = useState(0);
  const activeUidRef = useRef(null);

  useEffect(() => {
    if (authLoading) {
      setProfileLoading(true);
      return undefined;
    }

    if (!currentUser || !currentUser.uid) {
      activeUidRef.current = null;
      setProfile(buildEmptyProfile());
      setProfileError("");
      setProfileLoading(false);
      return undefined;
    }

    let cancelled = false;
    const uid = currentUser.uid;
    activeUidRef.current = uid;
    setProfileLoading(true);
    setProfileError("");

    loadUserProfile(currentUser)
      .then((loaded) => {
        if (cancelled || activeUidRef.current !== uid) return;
        setProfile(loaded);
        setProfileError("");
        setProfileLoading(false);
      })
      .catch((err) => {
        if (cancelled || activeUidRef.current !== uid) return;
        setProfile({
          uid,
          displayName: currentUser.displayName || "",
          email: currentUser.email || "",
          photoUrl: currentUser.photoURL || "",
          updatedAt: ""
        });
        setProfileError(
          formatFirestoreError(err, "Could not load your profile details.")
        );
        setProfileLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [currentUser, authLoading, reloadNonce]);

  const retryProfile = useCallback(() => {
    setReloadNonce((n) => n + 1);
  }, []);

  const updateDisplayName = useCallback(
    async (displayName) => {
      if (!currentUser || !currentUser.uid) {
        throw new Error("You must be logged in to update your profile.");
      }

      setProfileSaving(true);
      setProfileError("");
      try {
        const savedName = await saveUserDisplayName(currentUser, displayName);
        if (activeUidRef.current === currentUser.uid) {
          setProfile((prev) => ({ ...prev, displayName: savedName }));
        }
        return savedName;
      } catch (err) {
        const message = formatFirestoreError(
          err,
          "Failed to update display name."
        );
        setProfileError(message);
        throw new Error(message);
      } finally {
        setProfileSaving(false);
      }
    },
    [currentUser]
  );

  const uploadProfilePicture = useCallback(
    async (file) => {
      if (!currentUser || !currentUser.uid) {
        throw new Error("You must be logged in to upload a profile picture.");
      }

      setProfileSaving(true);
      setProfileError("");
      try {
        const compressedUrl = await compressImageFile(file);
        const savedUrl = await saveUserPhoto(currentUser, compressedUrl);
        if (activeUidRef.current === currentUser.uid) {
          setProfile((prev) => ({ ...prev, photoUrl: savedUrl }));
        }
        return savedUrl;
      } catch (err) {
        const message = formatFirestoreError(
          err,
          "Failed to upload profile picture."
        );
        setProfileError(message);
        throw new Error(message);
      } finally {
        setProfileSaving(false);
      }
    },
    [currentUser]
  );

  const removeProfilePicture = useCallback(async () => {
    if (!currentUser || !currentUser.uid) {
      throw new Error("You must be logged in to remove your profile picture.");
    }

    setProfileSaving(true);
    setProfileError("");
    try {
      await saveUserPhoto(currentUser, "");
      if (activeUidRef.current === currentUser.uid) {
        setProfile((prev) => ({ ...prev, photoUrl: "" }));
      }
    } catch (err) {
      const message = formatFirestoreError(
        err,
        "Failed to remove profile picture."
      );
      setProfileError(message);
      throw new Error(message);
    } finally {
      setProfileSaving(false);
    }
  }, [currentUser]);

  const value = {
    profile,
    profileLoading,
    profileSaving,
    profileError,
    retryProfile,
    updateDisplayName,
    uploadProfilePicture,
    removeProfilePicture
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error("useProfile must be used inside a ProfileProvider");
  }
  return ctx;
}
