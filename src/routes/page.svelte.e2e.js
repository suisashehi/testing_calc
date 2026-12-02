// E2E-TEST (End-to-End)
// Playwright startet die ganze App und öffnet sie in einem echten Browser.
// Wir machen genau das, was ein Benutzer machen würde.

import { expect, test } from '@playwright/test';

test('Rechner addiert zwei Zahlen', async ({ page }) => {
	// 1. Startseite öffnen
	await page.goto('/');

	// 2. Zahlen eintippen
	await page.getByLabel('Zahl 1').fill('2');
	await page.getByLabel('Zahl 2').fill('3');

	// 3. Auf calc klicken
	await page.getByRole('button', { name: 'calc' }).click();

	// 4. Ergebnis prüfen
	await expect(page.getByText('Result: 5')).toBeVisible();
});
