import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
    firebaseConfig.authDomain &&
    firebaseConfig.projectId &&
    firebaseConfig.appId
);

function createFirestoreInstance(firebaseApp) {
  try {
    const canUseIndexedDb =
      typeof window !== "undefined" && typeof window.indexedDB !== "undefined";

    return initializeFirestore(firebaseApp, {
      experimentalAutoDetectLongPolling: true,
      ...(canUseIndexedDb
        ? {
            localCache: persistentLocalCache({
              tabManager: persistentMultipleTabManager()
            })
          }
        : {})
    });
  } catch {
    return getFirestore(firebaseApp);
  }
}

let app = null;
let auth = null;
let db = null;

if (isFirebaseConfigured) {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = createFirestoreInstance(app);
}

export { app, auth, db };
