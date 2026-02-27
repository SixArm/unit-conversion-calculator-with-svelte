import { describe, it, expect } from 'vitest';
import {
	inchesToCentimeters,
	centimetersToInches,
	feetToMeters,
	metersToFeet
} from './length';

describe('inches ↔ centimeters', () => {
	it('converts 1 inch to 2.54 cm', () => {
		expect(inchesToCentimeters(1)).toBeCloseTo(2.54, 2);
	});

	it('converts 12 inches to 30.48 cm', () => {
		expect(inchesToCentimeters(12)).toBeCloseTo(30.48, 2);
	});

	it('converts 2.54 cm back to 1 inch', () => {
		expect(centimetersToInches(2.54)).toBeCloseTo(1, 2);
	});

	it('round-trips correctly', () => {
		expect(centimetersToInches(inchesToCentimeters(36))).toBeCloseTo(36, 5);
	});
});

describe('feet ↔ meters', () => {
	it('converts 1 foot to 0.3048 m', () => {
		expect(feetToMeters(1)).toBeCloseTo(0.3048, 4);
	});

	it('converts 6 feet to 1.8288 m (typical height)', () => {
		expect(feetToMeters(6)).toBeCloseTo(1.8288, 2);
	});

	it('converts 1 m back to 3.2808 ft', () => {
		expect(metersToFeet(1)).toBeCloseTo(3.2808, 2);
	});

	it('round-trips correctly', () => {
		expect(metersToFeet(feetToMeters(5.5))).toBeCloseTo(5.5, 5);
	});
});
