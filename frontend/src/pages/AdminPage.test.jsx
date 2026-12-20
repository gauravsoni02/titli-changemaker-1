import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { TextEncoder, TextDecoder } from "util";

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
global.IS_REACT_ACT_ENVIRONMENT = true;

const { MemoryRouter } = require("react-router-dom");
const mockAdminAPI = { get: jest.fn(), post: jest.fn(), patch: jest.fn() };
jest.mock("axios", () => ({ create: () => mockAdminAPI }));
jest.mock("@/auth/AuthContext", () => ({ formatApiErrorDetail: (detail) => detail }));
const AdminPage = require("./AdminPage").default;

let container;
let root;
beforeEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  mockAdminAPI.get.mockImplementation((path) => Promise.resolve({ data: path === "/me"
    ? { email: "admin@titli.demo" }
    : { items: path.startsWith("/schools") ? [{ id: "school-1", school_name: "Test School", status: "pending" }] : [], total: 1, page_size: 25 } }));
});
afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

async function renderPage() {
  await act(async () => root.render(<MemoryRouter><AdminPage /></MemoryRouter>));
}

test("signs in, loads all records, and keeps coordinator session separate", async () => {
  localStorage.setItem("titli_coordinator_token", "school-session");
  mockAdminAPI.post.mockResolvedValue({ data: { access_token: "admin-session" } });
  await renderPage();
  const password = container.querySelector('input[type="password"]');
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(password, "TitliAdminDemo123!");
    password.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => container.querySelector("form").dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
  expect(mockAdminAPI.post).toHaveBeenCalledWith("/login", { email: "admin@titli.demo", password: "TitliAdminDemo123!" });
  expect(container.textContent).toContain("Admin dashboard");
  expect(container.textContent).toContain("Test School");
  expect(localStorage.getItem("titli_admin_token")).toBe("admin-session");
  expect(localStorage.getItem("titli_coordinator_token")).toBe("school-session");
});

test("restores session and saves school status with admin authorization", async () => {
  localStorage.setItem("titli_admin_token", "admin-session");
  mockAdminAPI.patch.mockResolvedValue({ data: {} });
  await renderPage();
  await act(async () => {
    const select = container.querySelector("select");
    select.value = "suspended";
    select.dispatchEvent(new Event("change", { bubbles: true }));
  });
  expect(mockAdminAPI.patch).toHaveBeenCalledWith("/schools/school-1", { status: "suspended" }, { headers: { Authorization: "Bearer admin-session" } });
  expect(container.textContent).toContain("Status updated.");
});

test("clears an expired session and returns to sign in", async () => {
  localStorage.setItem("titli_admin_token", "expired");
  mockAdminAPI.get.mockRejectedValue({ response: { status: 401, data: { detail: "Admin session expired or invalid" } } });
  await renderPage();
  expect(localStorage.getItem("titli_admin_token")).toBeNull();
  expect(container.textContent).toContain("Admin sign in");
  expect(container.querySelector('[role="alert"]').textContent).toContain("expired");
});

test("signs out without clearing the coordinator session", async () => {
  localStorage.setItem("titli_admin_token", "admin-session");
  localStorage.setItem("titli_coordinator_token", "school-session");
  await renderPage();
  const button = Array.from(container.querySelectorAll("button")).find((item) => item.textContent === "Sign out");
  await act(async () => button.click());
  expect(container.textContent).toContain("Admin sign in");
  expect(localStorage.getItem("titli_admin_token")).toBeNull();
  expect(localStorage.getItem("titli_coordinator_token")).toBe("school-session");
});
