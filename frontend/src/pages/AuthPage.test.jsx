import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { TextEncoder, TextDecoder } from "util";

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
global.IS_REACT_ACT_ENVIRONMENT = true;

const { MemoryRouter, Routes, Route } = require("react-router-dom");
const AuthPage = require("./AuthPage").default;
const mockLogin = jest.fn();

jest.mock("@/auth/AuthContext", () => ({
  useAuth: () => ({ login: mockLogin }),
  formatApiErrorDetail: () => "Invalid credentials",
}));

let container;
let root;
beforeEach(() => {
  window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  mockLogin.mockReset();
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

function renderPage(path = "/login") {
  act(() => root.render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage />} />
        <Route path="/dashboard" element={<p>Dashboard</p>} />
      </Routes>
    </MemoryRouter>
  ));
}
function input(selector, value) {
  const element = container.querySelector(selector);
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}
function click(selector) {
  act(() => container.querySelector(selector).dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 })));
}

test("switches tabs with routes and keyboard while preserving entered details", () => {
  renderPage();
  input('[data-testid="login-email"]', "person@school.edu");
  click("#tab-signup");
  expect(container.querySelector("#tab-signup").getAttribute("aria-selected")).toBe("true");
  expect(container.querySelector("#panel-login").hasAttribute("inert")).toBe(true);
  act(() => container.querySelector("#tab-signup").dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowLeft", bubbles: true })));
  expect(container.querySelector("#tab-login").getAttribute("aria-selected")).toBe("true");
  expect(document.activeElement.id).toBe("tab-login");
  expect(container.querySelector('[data-testid="login-email"]').value).toBe("person@school.edu");
});

test("opens signup directly and keeps signup validation", () => {
  renderPage("/signup");
  expect(container.querySelector("#tab-signup").getAttribute("aria-selected")).toBe("true");
  act(() => container.querySelector("#panel-signup form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
  expect(container.querySelector('[role="alert"]').textContent).toBe("Please enter your full name.");
});

test("submits sign-in once and navigates to the dashboard", async () => {
  mockLogin.mockResolvedValueOnce({});
  renderPage();
  input('[data-testid="login-email"]', "person@school.edu");
  input('[data-testid="login-password"]', "password123");
  await act(async () => container.querySelector("#panel-login form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
  expect(mockLogin).toHaveBeenCalledTimes(1);
  expect(mockLogin).toHaveBeenCalledWith("person@school.edu", "password123");
  expect(container.textContent).toBe("Dashboard");
});


test("swipes between forms and ignores vertical scrolling", () => {
  renderPage();
  const surface = container.querySelector("#panel-login").parentElement;
  function touch(type, x, y) {
    const event = new Event(type, { bubbles: true });
    Object.defineProperty(event, type === "touchstart" ? "touches" : "changedTouches", { value: [{ clientX: x, clientY: y }] });
    act(() => surface.dispatchEvent(event));
  }
  touch("touchstart", 250, 100);
  touch("touchend", 100, 105);
  expect(container.querySelector("#tab-signup").getAttribute("aria-selected")).toBe("true");
  touch("touchstart", 100, 100);
  touch("touchend", 220, 300);
  expect(container.querySelector("#tab-signup").getAttribute("aria-selected")).toBe("true");
  touch("touchstart", 100, 100);
  touch("touchend", 250, 105);
  expect(container.querySelector("#tab-login").getAttribute("aria-selected")).toBe("true");
});
