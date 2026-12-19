import { test, expect } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

// Application signup route
const signupPath = process.env.SIGNUP_PATH || "/signup";

// Valid test password
const validPassword = "StrongPass@12345";
const validConfirmPassword = validPassword;

// Generate a unique email for every successful signup attempt
function generateUniqueEmail() {
  const configuredEmail = process.env.TEST_EMAIL || "qa.tester@example.com";

  const [localPart, domain] = configuredEmail.split("@");

  return `${localPart}+${Date.now()}@${domain}`;
}

// Reusable function to verify that a locator
// identifies exactly one visible and enabled element.
async function verifyLocator(locator, elementName) {
  await expect(locator, `${elementName} should exist exactly once`).toHaveCount(
    1,
  );

  await expect(locator, `${elementName} should be visible`).toBeVisible();

  await expect(locator, `${elementName} should be enabled`).toBeEnabled();
}

// ============================================
// TEST CASE 1: SUCCESSFUL USER SIGNUP
// ============================================

test("TC_SIGNUP_001 - User should be able to signup successfully", async ({
  page,
}) => {
  // STEP 1: Open the signup page
  await page.goto(signupPath);

  // Verify that the signup page has loaded
  await expect(
    page.getByRole("heading", {
      name: "Create your account",
      exact: true,
    }),
  ).toBeVisible();

  // STEP 2: Identify form elements using object locators

  const fullNameField = page.getByLabel("Full Name");

  const emailField = page.getByLabel("Email");

  const passwordField = page.getByLabel("Password", { exact: true });

  const confirmPasswordField = page.getByLabel("Confirm Password", {
    exact: true,
  });

  const createAccountButton = page.getByRole("button", {
    name: "Create Account",
    exact: true,
  });

  // STEP 3: Verify that all required elements
  // exist before interacting with them

  await verifyLocator(fullNameField, "Full Name field");

  await verifyLocator(emailField, "Email field");

  await verifyLocator(passwordField, "Password field");

  await verifyLocator(confirmPasswordField, "Confirm Password field");

  await verifyLocator(createAccountButton, "Create Account button");

  // STEP 4: Prepare valid registration information

  const fullName = "QA Automation Tester";

  const email = generateUniqueEmail();

  // STEP 5: Enter registration details

  await fullNameField.fill(fullName);

  await emailField.fill(email);

  await passwordField.fill(validPassword);

  await confirmPasswordField.fill(validConfirmPassword);

  // STEP 6: Verify that the entered information
  // has been populated correctly

  await expect(fullNameField).toHaveValue(fullName);

  await expect(emailField).toHaveValue(email);

  await expect(passwordField).toHaveValue(validPassword);

  await expect(confirmPasswordField).toHaveValue(validConfirmPassword);

  // STEP 7: Submit the registration form

  await createAccountButton.click();

  // STEP 8: Verify successful account creation

  const successMessage = page.getByText(
    "Account created! Please check your email.",
    { exact: true },
  );

  await expect(successMessage).toBeVisible({
    timeout: 15000,
  });

  // If the success message is visible,
  // Playwright marks this test as PASSED.
});

// ============================================
// TEST CASE 2: PASSWORD MISMATCH VALIDATION
// ============================================

test("TC_SIGNUP_002 - System should reject mismatched passwords", async ({
  page,
}) => {
  // STEP 1: Open the signup page
  await page.goto(signupPath);

  // STEP 2: Identify the form elements

  const fullNameField = page.getByLabel("Full Name");

  const emailField = page.getByLabel("Email");

  const passwordField = page.getByLabel("Password", { exact: true });

  const confirmPasswordField = page.getByLabel("Confirm Password", {
    exact: true,
  });

  const createAccountButton = page.getByRole("button", {
    name: "Create Account",
    exact: true,
  });

  // STEP 3: Verify that the required elements exist

  await verifyLocator(fullNameField, "Full Name field");

  await verifyLocator(emailField, "Email field");

  await verifyLocator(passwordField, "Password field");

  await verifyLocator(confirmPasswordField, "Confirm Password field");

  await verifyLocator(createAccountButton, "Create Account button");

  // STEP 4: Enter valid name and email

  await fullNameField.fill("QA Automation Tester");

  await emailField.fill(generateUniqueEmail());

  // STEP 5: Enter different passwords

  await passwordField.fill("StrongPass@12345");

  await confirmPasswordField.fill("DifferentPass@12345");

  // STEP 6: Verify that the passwords are different

  await expect(passwordField).not.toHaveValue("DifferentPass@12345");

  await expect(confirmPasswordField).not.toHaveValue("StrongPass@12345");

  // STEP 7: Submit the form

  await createAccountButton.click();

  // STEP 8: Verify that the correct warning appears

  const passwordMismatchMessage = page.getByText("Passwords do not match", {
    exact: true,
  });

  await expect(passwordMismatchMessage).toBeVisible({
    timeout: 10000,
  });

  // STEP 9: Verify that successful registration
  // did not occur

  const successMessage = page.getByText(
    "Account created! Please check your email.",
    { exact: true },
  );

  await expect(successMessage).toHaveCount(0);

  // If the warning is displayed and no success
  // message appears, this negative test PASSES.
});
