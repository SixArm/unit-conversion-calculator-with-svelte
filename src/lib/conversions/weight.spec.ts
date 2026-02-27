import { describe, it, expect } from 'vitest';
import { poundsToKilograms, kilogramsToPounds } from './weight';

describe('weight conversions', () => {
	it('converts 1 lb to 0.4536 kg', () => {
		expect(poundsToKilograms(1)).toBeCloseTo(0.4536, 2);
	});

	it('converts 150 lb to 68.04 kg (typical adult)', () => {
		expect(poundsToKilograms(150)).toBeCloseTo(68.04, 1);
	});

	it('converts 2.2 lb to ~1 kg', () => {
		expect(poundsToKilograms(2.20462)).toBeCloseTo(1.0, 2);
	});

	it('converts 1 kg back to 2.2046 lb', () => {
		expect(kilogramsToPounds(1)).toBeCloseTo(2.2046, 2);
	});

	it('converts 70 kg back to 154.32 lb', () => {
		expect(kilogramsToPounds(70)).toBeCloseTo(154.32, 1);
	});

	it('round-trips correctly', () => {
		expect(kilogramsToPounds(poundsToKilograms(185))).toBeCloseTo(185, 5);
	});
});
