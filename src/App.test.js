import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import * as firebaseAuth from "firebase/auth";
import { AppRoutes } from "./App";
import pythonTopics from "./data/pythonTopics";

let mockCurrentUser = null;
let mockListener = null;
const mockRegisteredUsers = new Map();

jest.mock("./firebase", () => ({
  app: {},
  auth: {},
  isFirebaseConfigured: true
}));

jest.mock("firebase/auth", () => ({
  browserLocalPersistence: "LOCAL",
  setPersistence: jest.fn(),
  onAuthStateChanged: jest.fn(),
  createUserWithEmailAndPassword: jest.fn(),
  signInWithEmailAndPassword: jest.fn(),
  signOut: jest.fn()
}));

function renderAtRoute(initialEntries = ["/"]) {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <AppRoutes />
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.clear();
  mockRegisteredUsers.clear();
  mockRegisteredUsers.set("student@example.com", "secret123");
  mockCurrentUser = { uid: "user-1", email: "student@example.com" };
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
      mockRegisteredUsers.set(email, password);
      mockCurrentUser = { uid: "user-1", email };
      if (mockListener) mockListener(mockCurrentUser);
      return { user: mockCurrentUser };
    }
  );
  firebaseAuth.signInWithEmailAndPassword.mockImplementation(
    async (_auth, email, password) => {
      if (
        !mockRegisteredUsers.has(email) ||
        mockRegisteredUsers.get(email) !== password
      ) {
        const err = new Error("Invalid credential");
        err.code = "auth/invalid-credential";
        throw err;
      }
      mockCurrentUser = { uid: "user-1", email };
      if (mockListener) mockListener(mockCurrentUser);
      return { user: mockCurrentUser };
    }
  );
  firebaseAuth.signOut.mockImplementation(async () => {
    mockCurrentUser = null;
    if (mockListener) mockListener(null);
  });
});

test("redirects unauthenticated user from protected routes to login page", () => {
  mockCurrentUser = null;
  renderAtRoute(["/"]);
  expect(screen.getByText(/log in to your workspace/i)).toBeInTheDocument();
});

test("validates registration, prevents duplicate email, and creates account", async () => {
  mockCurrentUser = null;
  renderAtRoute(["/register"]);

  // Invalid email
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "bad-email" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));
  expect(
    screen.getByText(/please enter a valid email address/i)
  ).toBeInTheDocument();

  // Mismatched passwords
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

  // Duplicate email error from Firebase
  fireEvent.change(screen.getByPlaceholderText(/re-enter your password/i), {
    target: { value: "secret123" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));
  await waitFor(() => {
    expect(
      screen.getByText(/an account with this email already exists/i)
    ).toBeInTheDocument();
  });

  // Successful registration redirects to dashboard
  fireEvent.change(screen.getByPlaceholderText(/you@example\.com/i), {
    target: { value: "newlearner@example.com" }
  });
  fireEvent.click(screen.getByRole("button", { name: /create account/i }));
  await waitFor(() => {
    expect(screen.getByText(/learn python\./i)).toBeInTheDocument();
  });
});

test("handles login errors, authenticates user, persists session across refresh, and logs out", async () => {
  mockCurrentUser = null;
  const { unmount } = renderAtRoute(["/login"]);

  // Wrong password shows Firebase error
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

  // Valid login enters dashboard
  fireEvent.change(screen.getByPlaceholderText(/enter your password/i), {
    target: { value: "secret123" }
  });
  fireEvent.click(screen.getByRole("button", { name: /log in/i }));
  await waitFor(() => {
    expect(screen.getByText(/learn python\./i)).toBeInTheDocument();
  });

  // Simulated page refresh stays logged in
  unmount();
  renderAtRoute(["/"]);
  expect(screen.getByText(/learn python\./i)).toBeInTheDocument();

  // Logout redirects to login
  fireEvent.click(screen.getByRole("button", { name: /logout/i }));
  await waitFor(() => {
    expect(screen.getByText(/log in to your workspace/i)).toBeInTheDocument();
  });
});

test("every basic Python topic has 10 quiz questions, 10 tasks, and 10 debugging challenges", () => {
  expect(pythonTopics.length).toBe(6);
  pythonTopics.forEach((topic) => {
    expect(topic.quiz).toHaveLength(10);
    expect(topic.tasks).toHaveLength(10);
    expect(topic.debugs).toHaveLength(10);
  });
});

test("renders dashboard with basic modules and search filtering", () => {
  renderAtRoute(["/"]);
  expect(screen.getByText(/learn python\./i)).toBeInTheDocument();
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

test("opens a basic lesson, shows easy notes, runs code example, and marks complete", () => {
  renderAtRoute(["/"]);
  fireEvent.click(screen.getByRole("button", { name: /start learning/i }));

  expect(screen.getByText(/easy notes/i)).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /run example/i }));
  expect(screen.getByText(/expected console output/i)).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: /mark as complete/i }));
  expect(screen.getByRole("button", { name: /completed/i })).toBeInTheDocument();
});

test("completes 10-question quiz, checks tasks (10 per topic), solves debugging (10 per topic), and tracks progress", () => {
  renderAtRoute(["/"]);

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
  expect(screen.getByText(/0% complete/i)).toBeInTheDocument();
});

test("toggles mobile navigation menu open and closes on selection", () => {
  renderAtRoute(["/"]);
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
