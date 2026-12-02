import { expect, test } from '@playwright/test';

async function login(page: import('@playwright/test').Page, password = 'admin123') {
  await page.getByLabel('Email').fill('admin@company.com');
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
}

test('protected route redirects to login, wrong password fails', async ({ page }) => {
  await page.goto('/employees');
  await expect(page).toHaveURL(/login/);
  await login(page, 'wrong');
  await expect(page.getByRole('alert')).toContainText('Incorrect');
});

test.describe('signed in', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/employees');
    await login(page);
    await expect(page.getByRole('heading', { name: 'Employees' })).toBeVisible();
  });

  test('searches employees', async ({ page }) => {
    await page.getByLabel('Search employees').fill('Ayesha');
    await expect(page.getByRole('link', { name: 'Ayesha Khan' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Bilal Ahmed' })).toHaveCount(0);
  });

  test('adds an employee', async ({ page }) => {
    const name = `E2E User ${Date.now()}`;
    await page.getByRole('link', { name: 'Add employee' }).click();
    await page.getByLabel('Full name').fill(name);
    await page.getByLabel('Email').fill('e2e@company.com');
    await page.getByLabel('Department').selectOption('Design');
    await page.getByLabel('Role').fill('Tester');
    await page.getByLabel('Salary').fill('90000');
    await page.getByRole('button', { name: 'Add employee' }).click();
    await expect(page.getByText('Employee added')).toBeVisible();
    await page.getByLabel('Search employees').fill(name);
    await expect(page.getByRole('link', { name })).toBeVisible();
  });
});
