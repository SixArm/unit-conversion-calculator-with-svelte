import { expect, test } from '@playwright/test';

test('home page loads with converter cards', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toBeVisible();
	const cards = page.locator('.card');
	await expect(cards).toHaveCount(7);
});

test('temperature conversion produces correct output', async ({ page }) => {
	await page.goto('/');
	const card = page.locator('.card').first();
	const input = card.locator('input[type="number"]');
	await input.fill('98.6');
	const output = card.locator('input[readonly]');
	await expect(output).toHaveValue('37.0');
});

test('swap button reverses conversion direction', async ({ page }) => {
	await page.goto('/');
	const card = page.locator('.card').first();
	const input = card.locator('input[type="number"]');
	await input.fill('98.6');

	const swapButton = card.locator('button');
	await swapButton.click();

	const newInput = card.locator('input[type="number"]');
	await expect(newInput).toHaveValue('37.0');

	const output = card.locator('input[readonly]');
	await expect(output).toHaveValue('98.6');
});
