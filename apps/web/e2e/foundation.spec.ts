import { expect, test } from '@playwright/test';

const citizenEmail = process.env.E2E_CITIZEN_EMAIL;
const citizenPassword = process.env.E2E_CITIZEN_PASSWORD;
const hasCitizenCreds = Boolean(citizenEmail && citizenPassword);

test.describe('CivicLens Public, Auth & Protected Route Foundation', () => {
  test('renders redesigned landing page and primary navigation', async ({ page }) => {
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: /Your City\.\s*Your Voice\.\s*Your Impact\./i }),
    ).toBeVisible();
    await expect(page.getByRole('link', { name: /Report an Issue/i }).first()).toBeVisible();
    await expect(page.getByText('Roads & Infrastructure').first()).toBeVisible();
    await expect(page.getByText('Traffic & Mobility').first()).toBeVisible();
  });

  test('renders dedicated /about page with mission and categories', async ({ page }) => {
    await page.goto('/about');
    await expect(
      page.getByRole('heading', { name: /Clear Civic Reporting & Trackable Resolution\./i }),
    ).toBeVisible();
    await expect(page.getByText('Supported Civic Categories')).toBeVisible();
  });

  test('renders /login and /register pages', async ({ page }) => {
    await page.goto('/login');
    await expect(page.getByRole('heading', { name: /Welcome back to CivicLens/i })).toBeVisible();
    await expect(page.getByLabel(/Email/i)).toBeVisible();
    await expect(page.getByLabel(/Password/i)).toBeVisible();

    await page.goto('/register');
    await expect(page.getByLabel(/Full Name/i)).toBeVisible();
    await expect(page.getByLabel(/Email/i)).toBeVisible();
  });

  test('redirects unauthenticated visitors on protected routes to /login', async ({ page }) => {
    for (const protectedRoute of [
      '/citizen',
      '/citizen/complaints',
      '/dashboard',
      '/dashboard/roads',
      '/admin',
      '/profile',
      '/settings',
    ]) {
      await page.goto(protectedRoute);
      await expect(page).toHaveURL(/\/login\?redirectTo=/);
    }
  });

  test('allows authenticated citizen access and blocks admin portal access', async ({ page }) => {
    test.skip(
      !hasCitizenCreds,
      'Requires E2E_CITIZEN_EMAIL and E2E_CITIZEN_PASSWORD test-account configuration.',
    );

    await page.goto('/login');
    await page.getByLabel(/Email/i).fill(citizenEmail!);
    await page.getByLabel(/Password/i).fill(citizenPassword!);
    await page.getByRole('button', { name: /Sign In/i }).click();

    await expect(page).toHaveURL(/\/citizen/);
    await expect(page.getByText('Your Civic Reports')).toBeVisible();

    await page.goto('/admin');
    await expect(page).toHaveURL(/\/citizen\?error=forbidden/);
  });
});
