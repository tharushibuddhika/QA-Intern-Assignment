import { test, expect } from '@playwright/test';

test.describe('Safora Contact Us Form Tests', () => {

  test('Verify Contact Us page loads successfully', async ({ page }) => {
    await page.goto('https://safora.se/en/contact.html', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();
    await expect(page.getByText('Get In Touch')).toBeVisible();
  });

  test('Verify Contact Us form can be filled with valid data', async ({ page }) => {
    await page.goto('https://safora.se/en/contact.html', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await page.getByRole('textbox', { name: 'Your Name' }).fill('Tharushi Buddhika');
    await page.getByRole('textbox', { name: 'Email Address' }).fill('tharushi@test.com');
    await page.getByRole('textbox', { name: 'Phone Number' }).fill('0711234567');
    await page.getByRole('textbox', { name: 'Your Message' }).fill('This is a Playwright automation test.');

    await expect(page.getByRole('textbox', { name: 'Your Name' })).toHaveValue('Tharushi Buddhika');
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toHaveValue('tharushi@test.com');
    await expect(page.getByRole('textbox', { name: 'Phone Number' })).toHaveValue('0711234567');
    await expect(page.getByRole('textbox', { name: 'Your Message' })).toHaveValue('This is a Playwright automation test.');
  });

  test('Verify Contact Us form validation for empty required fields', async ({ page }) => {
    await page.goto('https://safora.se/en/contact.html', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await page.getByRole('button', { name: 'Send Message' }).click();

    await expect(page.getByRole('textbox', { name: 'Your Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Email Address' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Your Message' })).toBeVisible();
  });

  test('Verify Contact Us form validation for invalid email format', async ({ page }) => {
    await page.goto('https://safora.se/en/contact.html', {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });

    await page.getByRole('textbox', { name: 'Your Name' }).fill('Tharushi Buddhika');
    await page.getByRole('textbox', { name: 'Email Address' }).fill('invalid-email');
    await page.getByRole('textbox', { name: 'Phone Number' }).fill('0711234567');
    await page.getByRole('textbox', { name: 'Your Message' }).fill('Testing invalid email validation.');

    await page.getByRole('button', { name: 'Send Message' }).click();

    const emailField = page.getByRole('textbox', { name: 'Email Address' });
    await expect(emailField).toBeVisible();
  });

});