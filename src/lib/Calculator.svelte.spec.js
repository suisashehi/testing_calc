// KOMPONENTENTEST
// Wir testen nur die Komponente Calculator.svelte in einem Browser.
// Die ganze Seite (Layout, Route) brauchen wir dafür nicht.

import { page } from 'vitest/browser';
import { describe, expect, it } from 'vitest';
import { render } from 'vitest-browser-svelte';
import Calculator from './Calculator.svelte';

describe('Calculator.svelte', () => {
	it('zeigt am Anfang noch kein Ergebnis', async () => {
		render(Calculator);

		// Vor dem Klick darf "Result" nicht da sein
		await expect.element(page.getByText('Result:')).not.toBeInTheDocument();
	});

	it('zeigt das Ergebnis nach dem Klick auf calc', async () => {
		render(Calculator);

		// 1. Zahlen in die Felder schreiben
		await page.getByLabelText('Zahl 1').fill('2');
		await page.getByLabelText('Zahl 2').fill('3');

		// 2. Auf den Button klicken
		await page.getByRole('button', { name: 'calc' }).click();

		// 3. Prüfen, ob das richtige Ergebnis da steht
		await expect.element(page.getByText('Result: 5')).toBeInTheDocument();
	});
});
