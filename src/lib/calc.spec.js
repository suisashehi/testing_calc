// UNIT-TEST
// Wir testen nur die Funktion add(), ohne Browser und ohne Svelte.

import { describe, it, expect } from 'vitest';
import { add } from './calc';

describe('add', () => {
	it('addiert zwei positive Zahlen', () => {
		expect(add(2, 3)).toBe(6);
	});

	it('funktioniert mit negativen Zahlen', () => {
		expect(add(-4, 1)).toBe(-3);
	});

	it('funktioniert mit 0', () => {
		expect(add(0, 7)).toBe(7);
	});
});
