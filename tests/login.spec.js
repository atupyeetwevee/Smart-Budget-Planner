import { test, expect } from "@playwright/test";
import "dotenv/config";

// Read credentials from the .env file
const email = process.env.TEST_EMAIL;
const validPassword = process.env.TEST_PASSWORD;
const invalidPassword = process.env.INVALID_PASSWORD;

// Get login page path
const loginPath = process.env.LOGIN_PATH || "/login";

// Validate environment variables before testing
if (!email || !validPassword || !invalidPassword) {
  throw new Error("Missing login credentials in .env file");
}

if (validPassword === invalidPassword) {
  throw new Error("Valid and invalid passwords must be different");
}

// Common setup before each test
test.beforeEach(async ({ page }) => {
  // Navigate to the login page
  await page.goto(loginPath);

  // Confirm that the login page has loaded
  await expect(
    page.getByRole("heading", {
      name: "Welcome back",
      exact: true,
    }),
  ).toBeVisible();
});

// Group related login tests
test.describe("Smart Budget Planner Login Tests", () => {
  // TC_LOGIN_001: Successful Login
  test("User should be able to login successfully", async ({ page }) => {
    // Identify the email field
    const emailInput = page.getByLabel("Email");

    // Identify the password field
    const passwordInput = page.getByLabel("Password");

    // Identify the Login button
    const loginButton = page.getByRole("button", {
      name: "Login",
      exact: true,
    });

    // STEP 1: Verify login form elements
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeVisible();

    // STEP 2: Verify the button is enabled
    await expect(loginButton).toBeEnabled();

    // STEP 3: Enter valid credentials
    await emailInput.fill(email);
    await passwordInput.fill(validPassword);

    // STEP 4: Verify email was entered correctly
    await expect(emailInput).toHaveValue(email);

    // STEP 5: Submit login form
    await loginButton.click();

    // STEP 6: Verify successful login
    const dashboardHeading = page.getByRole("heading", {
      name: /^Welcome,\s*.+/,
    });

    await expect(dashboardHeading).toBeVisible();

    // STEP 7: Verify dashboard navigation
    // await expect(page.getByText("Overview", { exact: true })).toBeVisible();
  });

  // TC_LOGIN_002: Unsuccessful Login
  test("System should reject invalid login credentials", async ({ page }) => {
    // Identify login form elements
    const emailInput = page.getByLabel("Email");

    const passwordInput = page.getByLabel("Password");

    const loginButton = page.getByRole("button", {
      name: "Login",
      exact: true,
    });

    // STEP 1: Verify form elements
    await expect(emailInput).toBeVisible();
    await expect(passwordInput).toBeVisible();
    await expect(loginButton).toBeEnabled();

    // STEP 2: Enter registered email
    await emailInput.fill(email);

    // STEP 3: Enter incorrect password
    await passwordInput.fill(invalidPassword);

    // STEP 4: Submit login form
    await loginButton.click();

    // STEP 5: Verify expected error message
    await expect(
      page.getByText("Invalid login credentials", {
        exact: true,
      }),
    ).toBeVisible();

    // STEP 6: Verify dashboard is not accessible
    await expect(
      page.getByRole("heading", {
        name: /^Welcome,\s*.+/,
      }),
    ).not.toBeVisible();
  });
});
