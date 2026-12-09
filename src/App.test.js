import {
  fireEvent,
  render,
  screen,
  waitFor,
  within
} from "@testing-library/react";

jest.setTimeout(15000);
import { MemoryRouter } from "react-router-dom";
import * as firebaseAuth from "firebase/auth";
import * as firestore from "firebase/firestore";
import { auth as mockAuthObj } from "./firebase";
import { AppRoutes } from "./App";
import pythonTopics from "./data/pythonTopics";
import { loadOrInitializeUserProgress } from "./services/progressService";

let mockCurrentUser = null;
let mockListener = null;
let nextUidCounter = 1;
const mockRegisteredUsers = new Map();
const mockFirestoreStore = new Map();

jest.mock("./firebase", () => ({
  app: {},
  auth: { currentUser: null },
  db: {},
  isFirebaseConfigured: true
}));

jest.mock("firebase/auth", () => ({
  browserLocalPersistence: "LOCAL",
  setPersistence: jest.fn(),
  onAuthStateChanged: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  sendPasswordResetEmail: jest.fn(),
  updateProfile: jest.fn(),
  signOut: jest.fn()
}));

jest.mock("firebase/firestore", () => ({
  doc: jest.fn(),
  getDoc: jest.fn(),
  setDoc: jest.fn(),
  enableNetwork: jest.fn(),
  serverTimestamp: jest.fn(),
  writeBatch: jest.fn()
}));

function assertFirestoreAccess(path) {
  const parts = path.split("/");
  const uid = parts[1];
  if (!mockCurrentUser || mockCurrentUser.uid !== uid) {
    const err = new Error("Missing or insufficient permissions.");
    err.code = "permission-denied";
    throw err;
  }
}

function renderAtRoute(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AppRoutes />
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
  mockRegisteredUsers.clear();
  mockFirestoreStore.clear();
  nextUidCounter = 1;

  mockRegisteredUsers.set("student@example.com", {
    uid: "uid-default",
    password: "secret123",
    displayName: ""
  });
  mockCurrentUser = {
    uid: "uid-default",
    email: "student@example.com",
    displayName: ""
  };
  mockAuthObj.currentUser = mockCurrentUser;
  mockListener = null;

  firebaseAuth.setPersistence.mockResolvedValue();
  firebaseAuth.onAuthStateChanged.mockImplementation((_auth, callback) => {
    mockListener = callback;
    callback(mockCurrentUser);
    return () => {
      mockListener = null;
    };
  });
  firebaseAuth.createUserWithEmailAndPassword.mockImplementation(
    async (_auth, email, password) => {
      if (mockRegisteredUsers.has(email)) {
        const err = new Error("Email already in use");
        err.code = "auth/email-already-in-use";
        throw err;
      }
      const uid = `uid-${nextUidCounter++}`;
      mockRegisteredUsers.set(email, { uid, password, displayName: "" });
      mockCurrentUser = { uid, email, displayName: "" };
      mockAuthObj.currentUser = mockCurrentUser;
      if (mockListener) mockListener(mockCurrentUser);
      return { user: mockCurrentUser };
    }
  );
  firebaseAuth.signInWithEmailAndPassword.mockImplementation(
    async (_auth, email, password) => {
      const record = mockRegisteredUsers.get(email);
      if (!record || record.password !== password) {
        const err = new Error("Invalid credential");
        err.code = "auth/invalid-credential";
        throw err;
      }
      mockCurrentUser = {
        uid: record.uid,
        email,
        displayName: record.displayName || ""
      };
      mockAuthObj.currentUser = mockCurrentUser;
      if (mockListener) mockListener(mockCurrentUser);
      return { user: mockCurrentUser };
    }
  );
  firebaseAuth.updateProfile.mockImplementation(async (user, updates) => {
    if (user && updates && typeof updates.displayName === "string") {
      user.displayName = updates.displayName;
      const rec = mockRegisteredUsers.get(user.email);
      if (rec) rec.displayName = updates.displayName;
    }
  });
  firebaseAuth.signOut.mockImplementation(async () => {
    mockCurrentUser = null;
    mockAuthObj.currentUser = null;
    if (mockListener) mockListener(null);
  });
  firebaseAuth.sendPasswordResetEmail.mockImplementation(async (_auth, email) => {
    if (!mockRegisteredUsers.has(email)) {
      const err = new Error("User not found");
      err.code = "auth/user-not-found";
      throw err;
    }
  });

  firestore.serverTimestamp.mockImplementation(() => "MOCK_SERVER_TIMESTAMP");
  firestore.enableNetwork.mockResolvedValue();
  firestore.doc.mockImplementation((_db, ...segments) => ({
    path: segments.join("/")
  }));
  firestore.getDoc.mockImplementation(async (docRef) => {
    assertFirestoreAccess(docRef.path);
    const stored = mockFirestoreStore.get(docRef.path);
    return {
      exists: () => Boolean(stored),
      data: () => (stored ? { ...stored } : undefined)
    };
  });
  firestore.setDoc.mockImplementation(async (docRef, data, options) => {
    assertFirestoreAccess(docRef.path);
    if (options && options.merge && mockFirestoreStore.has(docRef.path)) {
      mockFirestoreStore.set(docRef.path, {
        ...mockFirestoreStore.get(docRef.path),
        ...data
      });
    } else {
      mockFirestoreStore.set(docRef.path, { ...data });
    }
  });
  firestore.writeBatch.mockImplementation(() => {
    const ops = [];
    return {
      set: (docRef, data, options) => {
        ops.push({ docRef, data, options });
      },
      commit: async () => {
        ops.forEach(({ docRef, data, options }) => {
          assertFirestoreAccess(docRef.path);
          if (options && options.merge && mockFirestoreStore.has(docRef.path)) {
            mockFirestoreStore.set(docRef.path, {
              ...mockFirestoreStore.get(docRef.path),
              ...data
            });
          } else {
            mockFirestoreStore.set(docRef.path, { ...data });
          }
        });
      }
    };
  });
});

test("isolates Firestore progress across multiple student accounts, persists on refresh, and blocks cross-user access", async () => {
  mockCurrentUser = null;
  const { unmount } = renderAtRoute(["/register"]);

  // 1. Student A registers -> starts with zero progress
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "alice@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/at least 6 characters/i), {
    target: { value: "alice123" }
  });
  fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
    target: { value: "alice123" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));

  expect(await screen.findByText(/learn python\./i)).toBeInTheDocument();
  expect(screen.getByText(/^0 \/ 12$/i)).toBeInTheDocument();

  const aliceUid = mockRegisteredUsers.get("alice@example.com").uid;
  expect(
    mockFirestoreStore.has(`users/${aliceUid}/progress/summary`)
  ).toBe(true);

  // 2. Student A completes lesson 1 in Module 1
  fireEvent.click(screen.getByRole("button", { name: /start learning/i }));
  fireEvent.click(screen.getByRole("button", { name: /mark as complete/i }));
  expect(screen.getByRole("button", { name: /completed/i })).toBeInTheDocument();
  await waitFor(() => {
    expect(
      mockFirestoreStore.get(`users/${aliceUid}/progress/lessons`)
        .completedLessonIds
    ).toEqual(["print-hello"]);
  });

  // 3. Student A logs out
  fireEvent.click(screen.getByRole("button", { name: /logout/i }));
  expect(
    await screen.findByText(/log in to your workspace/i)
  ).toBeInTheDocument();

  // 4 & 5. Student B registers and sees zero progress (never Alice's progress)
  fireEvent.click(screen.getByRole("link", { name: /create an account/i }));
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "bob@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/at least 6 characters/i), {
    target: { value: "bob12345" }
  });
  fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
    target: { value: "bob12345" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));

  expect(await screen.findByText(/learn python\./i)).toBeInTheDocument();
  expect(screen.getByText(/^0 \/ 12$/i)).toBeInTheDocument();

  const bobUid = mockRegisteredUsers.get("bob@example.com").uid;

  // 10. Student B cannot access Student A's Firestore documents
  await expect(
    loadOrInitializeUserProgress(aliceUid, "alice@example.com")
  ).rejects.toThrow(/uid mismatch|insufficient permissions/i);

  // 6. Student B completes a different lesson (Module 2 lesson 1)
  fireEvent.click(screen.getByRole("button", { name: /start learning/i }));
  fireEvent.click(
    screen.getByRole("button", { name: /saving values in variables/i })
  );
  fireEvent.click(screen.getByRole("button", { name: /mark as complete/i }));
  await waitFor(() => {
    expect(
      mockFirestoreStore.get(`users/${bobUid}/progress/lessons`)
        .completedLessonIds
    ).toEqual(["vars-boxes"]);
  });

  // 7. Student A logs back in and sees only Student A's original progress
  fireEvent.click(screen.getByRole("button", { name: /logout/i }));
  expect(
    await screen.findByText(/log in to your workspace/i)
  ).toBeInTheDocument();
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "alice@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
    target: { value: "alice123" }
  });
  fireEvent.click(screen.getByRole("button", { name: /log in/i }));
  expect(await screen.findByText(/learn python\./i)).toBeInTheDocument();
  expect(screen.getByText(/^1 \/ 12$/i)).toBeInTheDocument();

  // 9. Simulated browser refresh preserves Student A's progress
  unmount();
  renderAtRoute(["/"]);
  expect(await screen.findByText(/learn python\./i)).toBeInTheDocument();
  expect(screen.getByText(/^1 \/ 12$/i)).toBeInTheDocument();

  // 8. Student B logs back in and sees only Student B's own lesson
  fireEvent.click(screen.getByRole("button", { name: /logout/i }));
  expect(
    await screen.findByText(/log in to your workspace/i)
  ).toBeInTheDocument();
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "bob@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
    target: { value: "bob12345" }
  });
  fireEvent.click(screen.getByRole("button", { name: /log in/i }));
  expect(await screen.findByText(/learn python\./i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^progress$/i }));
  expect(screen.getByText(/lessons 1\/2/i)).toBeInTheDocument();
});

test("redirects unauthenticated user from protected routes to login page", async () => {
  mockCurrentUser = null;
  renderAtRoute(["/"]);
  expect(
    await screen.findByText(/log in to your workspace/i)
  ).toBeInTheDocument();
});

test("validates registration, prevents duplicate email, and handles login errors", async () => {
  mockCurrentUser = null;
  renderAtRoute(["/register"]);

  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "bad-email" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));
  expect(
    screen.getByText(/please enter a valid email address/i)
  ).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "student@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/at least 6 characters/i), {
    target: { value: "secret123" }
  });
  fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
    target: { value: "different" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));
  expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();

  fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
    target: { value: "secret123" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));
  await waitFor(() => {
    expect(
      screen.getByText(/an account with this email already exists/i)
    ).toBeInTheDocument();
  });

  fireEvent.click(screen.getByRole("link", { name: /log in/i }));
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "student@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
    target: { value: "wrongpass" }
  });
  fireEvent.click(screen.getByRole("button", { name: /log in/i }));
  await waitFor(() => {
    expect(
      screen.getByText(/invalid email or password/i)
    ).toBeInTheDocument();
  });
});

test("sends password reset email, handles invalid/Firebase errors, and returns to login", async () => {
  mockCurrentUser = null;
  renderAtRoute(["/login"]);

  fireEvent.click(screen.getByRole("link", { name: /forgot password\?/i }));
  expect(screen.getByText(/reset your password/i)).toBeInTheDocument();

  // Invalid email format
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "not-an-email" }
  });
  fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));
  expect(
    screen.getByText(/please enter a valid email address/i)
  ).toBeInTheDocument();

  // Unregistered email triggers Firebase error
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "unknown@example.com" }
  });
  fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));
  await waitFor(() => {
    expect(
      screen.getByText(/no account found with this email address/i)
    ).toBeInTheDocument();
  });

  // Registered email sends reset email and shows success message
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "student@example.com" }
  });
  fireEvent.click(screen.getByRole("button", { name: /send reset link/i }));
  await waitFor(() => {
    expect(
      screen.getByText(/password reset email sent!/i)
    ).toBeInTheDocument();
  });
  expect(firebaseAuth.sendPasswordResetEmail).toHaveBeenCalledWith(
    expect.anything(),
    "student@example.com"
  );

  // Return to login page
  fireEvent.click(screen.getByRole("link", { name: /back to login/i }));
  expect(screen.getByText(/log in to your workspace/i)).toBeInTheDocument();
});

test("every basic Python topic has 10 quiz questions, 10 tasks, and 10 debugging challenges", () => {
  expect(pythonTopics.length).toBe(6);
  pythonTopics.forEach((topic) => {
    expect(topic.quiz).toHaveLength(10);
    expect(topic.tasks).toHaveLength(10);
    expect(topic.debugs).toHaveLength(10);
  });
});

test("renders dashboard with basic modules and search filtering", async () => {
  renderAtRoute(["/"]);
  expect(await screen.findByText(/learn python\./i)).toBeInTheDocument();
  expect(screen.getByText(/1\. print & basic output/i)).toBeInTheDocument();

  const searchInput = screen.getByLabelText(/search topics and lessons/i);
  fireEvent.change(searchInput, { target: { value: "Basic Loops" } });
  expect(
    screen.getByText(/4\. basic loops \(for \/ while\)/i)
  ).toBeInTheDocument();
  expect(
    screen.queryByText(/1\. print & basic output/i)
  ).not.toBeInTheDocument();
});

test("opens a basic lesson, shows easy notes, runs code example, and marks complete", async () => {
  renderAtRoute(["/"]);
  await screen.findByText(/learn python\./i);
  fireEvent.click(screen.getByRole("button", { name: /start learning/i }));

  expect(screen.getByText(/easy notes/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /run example/i }));
  expect(screen.getByText(/expected console output/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /mark as complete/i }));
  expect(screen.getByRole("button", { name: /completed/i })).toBeInTheDocument();
});

test("completes 10-question quiz, checks tasks (10 per topic), solves debugging (10 per topic), and tracks progress", async () => {
  renderAtRoute(["/"]);
  await screen.findByText(/learn python\./i);

  // Complete all 10 questions in Module 1 Quiz
  fireEvent.click(screen.getByRole("button", { name: /^quiz$/i }));
  const firstTopic = pythonTopics[0];
  firstTopic.quiz.forEach((q, idx) => {
    const optionButtons = screen.getAllByRole("button").filter((btn) =>
      btn.className.includes("quiz-option")
    );
    fireEvent.click(optionButtons[q.correctIndex]);

    const nextOrFinish =
      idx + 1 < firstTopic.quiz.length ? /next question/i : /finish quiz/i;
    fireEvent.click(screen.getByRole("button", { name: nextOrFinish }));
  });

  expect(screen.getByText(/quiz complete/i)).toBeInTheDocument();
  expect(screen.getByText(/100%/i)).toBeInTheDocument();

  // Tasks flow (10 tasks in topic 1)
  fireEvent.click(screen.getByRole("button", { name: /^tasks$/i }));
  expect(screen.getByText(/task 1 of 10/i)).toBeInTheDocument();
  const editor = screen.getByLabelText(/python code editor/i);
  fireEvent.change(editor, {
    target: {
      value: 'print("Hello, World!")\nprint(10 + 5)'
    }
  });
  fireEvent.click(screen.getByRole("button", { name: /check solution/i }));
  expect(screen.getByText(/structure check passed/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /^next$/i }));
  expect(screen.getByText(/task 2 of 10/i)).toBeInTheDocument();

  // Debugging flow (10 challenges in topic 1)
  fireEvent.click(screen.getByRole("button", { name: /^debugging$/i }));
  expect(screen.getByText(/challenge 1 of 10/i)).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole("button", {
      name: /put quotes around welcome/i
    })
  );
  expect(screen.getByText(/spot on!/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /next challenge/i }));
  expect(screen.getByText(/challenge 2 of 10/i)).toBeInTheDocument();

  // Progress page & reset
  fireEvent.click(screen.getByRole("button", { name: /^progress$/i }));
  expect(screen.getByText(/overall course mastery/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /reset progress/i }));
  expect(await screen.findByText(/0% complete/i)).toBeInTheDocument();
});

test("toggles mobile navigation menu open and closes on selection", async () => {
  renderAtRoute(["/"]);
  await screen.findByText(/learn python\./i);
  const menuBtn = screen.getByRole("button", {
    name: /toggle navigation menu/i
  });
  expect(menuBtn).toHaveAttribute("aria-expanded", "false");

  fireEvent.click(menuBtn);
  expect(menuBtn).toHaveAttribute("aria-expanded", "true");

  fireEvent.click(screen.getByRole("button", { name: /python roadmap/i }));
  expect(menuBtn).toHaveAttribute("aria-expanded", "false");
  expect(screen.getByText(/python learning roadmap/i)).toBeInTheDocument();
});

test("manages independent student profiles, avatar uploads, theme persistence, and navbar logout", async () => {
  mockRegisteredUsers.set("second@example.com", {
    uid: "uid-second",
    password: "second123",
    displayName: ""
  });

  const { unmount } = renderAtRoute(["/"]);
  await screen.findByText(/learn python\./i);

  // Open navbar profile menu and navigate to Settings
  fireEvent.click(screen.getByRole("button", { name: /open profile menu/i }));
  const openedMenu = screen.getByRole("dialog", {
    name: /student profile menu/i
  });
  expect(within(openedMenu).getByText("student@example.com")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /^settings$/i }));
  expect(screen.getByText(/profile & settings/i)).toBeInTheDocument();

  // Student 1 updates display name and uploads a profile picture
  fireEvent.change(screen.getByPlaceholderText(/enter your name/i), {
    target: { value: "Aarav Sharma" }
  });
  fireEvent.click(screen.getByRole("button", { name: /save profile/i }));
  expect(
    await screen.findByText(/display name updated successfully/i)
  ).toBeInTheDocument();

  const fileInput = screen.getByLabelText(/upload profile picture/i);
  const avatarFile = new File(["avatar-bytes"], "avatar.png", {
    type: "image/png"
  });
  fireEvent.change(fileInput, { target: { files: [avatarFile] } });
  expect(
    await screen.findByText(/profile picture updated/i)
  ).toBeInTheDocument();
  expect(
    screen.getAllByAltText(/aarav sharma avatar/i).length
  ).toBeGreaterThanOrEqual(2);

  // Switch theme to Dark Mode and verify localStorage persistence across reload
  const themeSwitch = screen.getByRole("switch", { name: /toggle dark mode/i });
  fireEvent.click(themeSwitch);
  expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  expect(localStorage.getItem("pystudy_theme")).toBe("dark");

  unmount();
  renderAtRoute(["/"]);
  await screen.findByText(/learn python\./i);
  expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  expect(screen.getByAltText(/aarav sharma avatar/i)).toBeInTheDocument();

  // Logout from navbar profile menu -> clears state & redirects to login
  fireEvent.click(screen.getByRole("button", { name: /open profile menu/i }));
  const profileDialog = screen.getByRole("dialog", {
    name: /student profile menu/i
  });
  const menuLogoutBtn = Array.from(
    profileDialog.querySelectorAll("button")
  ).find((btn) => /logout/i.test(btn.textContent));
  fireEvent.click(menuLogoutBtn);
  expect(
    await screen.findByText(/log in to your workspace/i)
  ).toBeInTheDocument();

  // Student 2 logs in -> sees independent blank profile (no Student 1 name or photo)
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "second@example.com" }
  });
  fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
    target: { value: "second123" }
  });
  fireEvent.click(screen.getByRole("button", { name: /log in/i }));
  await screen.findByText(/learn python\./i);

  expect(screen.queryByAltText(/aarav sharma avatar/i)).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /open settings/i }));
  expect(screen.getByPlaceholderText(/enter your name/i)).toHaveValue("");
  expect(screen.getByLabelText(/student email address/i)).toHaveValue(
    "second@example.com"
  );
});

test("handles Firestore offline errors without overwriting data and recovers on Retry", async () => {
  const uid = "uid-default";
  mockFirestoreStore.set(`users/${uid}/progress/lessons`, {
    completedLessonIds: ["print-hello", "print-numbers"],
    incompleteLessonIds: [],
    lastVisitedLesson: null
  });
  mockFirestoreStore.set(`users/${uid}/progress/quizzes`, {
    completedQuizIds: [],
    quizResults: {}
  });
  mockFirestoreStore.set(`users/${uid}/progress/tasks`, {
    completedTaskIds: [],
    solvedDebugIds: []
  });
  mockFirestoreStore.set(`users/${uid}/progress/summary`, {
    uid,
    email: "student@example.com",
    progressPercentage: 10
  });

  // Simulate persistent offline failure across retries
  firestore.getDoc.mockRejectedValue(
    Object.assign(
      new Error("Failed to get document because the client is offline."),
      { code: "unavailable" }
    )
  );

  renderAtRoute(["/"]);
  expect(
    await screen.findByText(/cannot reach cloud firestore right now/i)
  ).toBeInTheDocument();

  // Existing student data must NOT be overwritten while offline
  expect(
    mockFirestoreStore.get(`users/${uid}/progress/lessons`).completedLessonIds
  ).toEqual(["print-hello", "print-numbers"]);

  // Restore online Firestore behavior and click Retry
  firestore.getDoc.mockImplementation(async (docRef) => {
    assertFirestoreAccess(docRef.path);
    const stored = mockFirestoreStore.get(docRef.path);
    return {
      exists: () => Boolean(stored),
      data: () => (stored ? { ...stored } : undefined)
    };
  });

  fireEvent.click(screen.getByRole("button", { name: /^retry$/i }));
  expect(await screen.findByText(/^2 \/ 12$/i)).toBeInTheDocument();
  expect(firestore.enableNetwork).toHaveBeenCalled();
});
