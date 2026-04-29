import { test, expect } from "@playwright/test";

const testEmail = `test-${Date.now()}@example.com`;
const testPassword = "password123";

test.describe("Habit Tracker app", () => {
  test("shows the splash screen and redirects unauthenticated users to /login", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("splash-screen")).toBeVisible();
    await expect(page).toHaveURL("/login", { timeout: 5000 });
  });

  test("redirects authenticated users from / to /dashboard", async ({
    page,
  }) => {
    // Set up a session in localStorage
    await page.goto("/login");
    await page.evaluate(() => {
      const user = {
        id: "user-e2e",
        email: "e2e@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("habit-tracker-users", JSON.stringify([user]));
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "user-e2e", email: "e2e@test.com" }),
      );
    });

    await page.goto("/");
    await expect(page).toHaveURL("/dashboard", { timeout: 5000 });
  });

  test("prevents unauthenticated access to /dashboard", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page).toHaveURL("/login", { timeout: 5000 });
  });

  test("signs up a new user and lands on the dashboard", async ({ page }) => {
    await page.goto("/signup");
    await page.getByTestId("auth-signup-email").fill(testEmail);
    await page.getByTestId("auth-signup-password").fill(testPassword);
    await page.getByTestId("auth-signup-submit").click();
    await expect(page).toHaveURL("/dashboard", { timeout: 5000 });
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
  });

  test("logs in an existing user and loads only that user's habits", async ({
    page,
  }) => {
    // Seed a user with a habit
    await page.goto("/login");
    await page.evaluate(() => {
      const user = {
        id: "user-seed",
        email: "seed@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      };
      const habit = {
        id: "habit-seed",
        userId: "user-seed",
        name: "Seed Habit",
        description: "",
        frequency: "daily",
        createdAt: new Date().toISOString(),
        completions: [],
      };
      localStorage.setItem("habit-tracker-users", JSON.stringify([user]));
      localStorage.setItem("habit-tracker-habits", JSON.stringify([habit]));
    });

    await page.getByTestId("auth-login-email").fill("seed@test.com");
    await page.getByTestId("auth-login-password").fill("password123");
    await page.getByTestId("auth-login-submit").click();

    await expect(page).toHaveURL("/dashboard", { timeout: 5000 });
    await expect(page.getByTestId("habit-card-seed-habit")).toBeVisible();
  });

  test("creates a habit from the dashboard", async ({ page }) => {
    await page.goto("/login");
    await page.evaluate(() => {
      const user = {
        id: "user-create",
        email: "create@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("habit-tracker-users", JSON.stringify([user]));
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "user-create", email: "create@test.com" }),
      );
    });

    await page.goto("/dashboard");
    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Exercise Daily");
    await page.getByTestId("habit-description-input").fill("30 mins workout");
    await page.getByTestId("habit-save-button").click();

    await expect(page.getByTestId("habit-card-exercise-daily")).toBeVisible();
  });

  test("completes a habit for today and updates the streak", async ({
    page,
  }) => {
    await page.goto("/login");
    await page.evaluate(() => {
      const user = {
        id: "user-complete",
        email: "complete@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      };
      const habit = {
        id: "habit-complete",
        userId: "user-complete",
        name: "Morning Run",
        description: "",
        frequency: "daily",
        createdAt: new Date().toISOString(),
        completions: [],
      };
      localStorage.setItem("habit-tracker-users", JSON.stringify([user]));
      localStorage.setItem("habit-tracker-habits", JSON.stringify([habit]));
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "user-complete", email: "complete@test.com" }),
      );
    });

    await page.goto("/dashboard");

    const streakBadge = page.getByTestId("habit-streak-morning-run");
    await expect(streakBadge).toContainText("0");

    await page.getByTestId("habit-complete-morning-run").click();

    await expect(streakBadge).toContainText("1");
  });

  test("persists session and habits after page reload", async ({ page }) => {
    await page.goto("/signup");
    const uniqueEmail = `persist-${Date.now()}@test.com`;
    await page.getByTestId("auth-signup-email").fill(uniqueEmail);
    await page.getByTestId("auth-signup-password").fill("password123");
    await page.getByTestId("auth-signup-submit").click();
    await expect(page).toHaveURL("/dashboard", { timeout: 5000 });

    await page.getByTestId("create-habit-button").click();
    await page.getByTestId("habit-name-input").fill("Read Books");
    await page.getByTestId("habit-save-button").click();
    await expect(page.getByTestId("habit-card-read-books")).toBeVisible();

    // Reload
    await page.reload();

    await expect(page.getByTestId("dashboard-page")).toBeVisible();
    await expect(page.getByTestId("habit-card-read-books")).toBeVisible();
  });

  test("logs out and redirects to /login", async ({ page }) => {
    await page.goto("/login");
    await page.evaluate(() => {
      const user = {
        id: "user-logout",
        email: "logout@test.com",
        password: "password123",
        createdAt: new Date().toISOString(),
      };
      localStorage.setItem("habit-tracker-users", JSON.stringify([user]));
      localStorage.setItem(
        "habit-tracker-session",
        JSON.stringify({ userId: "user-logout", email: "logout@test.com" }),
      );
    });

    await page.goto("/dashboard");
    await expect(page.getByTestId("dashboard-page")).toBeVisible();
    await page.getByTestId("auth-logout-button").click();
    await expect(page).toHaveURL("/login", { timeout: 5000 });
  });

  test("loads the cached app shell when offline after the app has been loaded once", async ({
    page,
    context,
  }) => {
    // Visit the app online first to cache it
    await page.goto("/");
    await expect(page).toHaveURL("/login", { timeout: 5000 });

    // Wait for service worker to install
    await page.waitForTimeout(2000);

    // Go offline
    await context.setOffline(true);

    // Try to load the app shell
    await page.goto("/");

    // Should not show a browser error page — some content should be visible
    const body = await page.locator("body").textContent();
    expect(body).not.toBeNull();
    expect(body!.length).toBeGreaterThan(0);

    // Go back online
    await context.setOffline(false);
  });
});
