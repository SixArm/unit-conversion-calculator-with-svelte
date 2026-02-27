import { describe, it, expect } from 'vitest';
import {
	fluidOuncesToMilliliters,
	millilitersToFluidOunces,
	gallonsToLiters,
	litersToGallons
} from './volume';

describe('fluid ounces ↔ milliliters', () => {
	it('converts 1 fl oz to 29.57 mL', () => {
		expect(fluidOuncesToMilliliters(1)).toBeCloseTo(29.57, 1);
	});

	it('converts 8 fl oz (1 cup) to ~236.6 mL', () => {
		expect(fluidOuncesToMilliliters(8)).toBeCloseTo(236.59, 1);
	});

	it('converts 29.57 mL back to 1 fl oz', () => {
		expect(millilitersToFluidOunces(29.5735)).toBeCloseTo(1, 2);
	});

	it('round-trips correctly', () => {
		expect(millilitersToFluidOunces(fluidOuncesToMilliliters(16))).toBeCloseTo(16, 5);
	});
});

describe('gallons ↔ liters', () => {
	it('converts 1 gallon to 3.785 L', () => {
		expect(gallonsToLiters(1)).toBeCloseTo(3.785, 2);
	});

	it('converts 1 L back to 0.2642 gal', () => {
		expect(litersToGallons(1)).toBeCloseTo(0.2642, 2);
	});

	it('round-trips correctly', () => {
		expect(litersToGallons(gallonsToLiters(5))).toBeCloseTo(5, 5);
	});
});
