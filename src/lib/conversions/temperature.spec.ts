import { describe, it, expect } from 'vitest';
import { fahrenheitToCelsius, celsiusToFahrenheit } from './temperature';

describe('temperature conversions', () => {
	it('converts body temperature 98.6°F to 37°C', () => {
		expect(fahrenheitToCelsius(98.6)).toBeCloseTo(37.0, 1);
	});

	it('converts freezing point 32°F to 0°C', () => {
		expect(fahrenheitToCelsius(32)).toBeCloseTo(0, 1);
	});

	it('converts boiling point 212°F to 100°C', () => {
		expect(fahrenheitToCelsius(212)).toBeCloseTo(100, 1);
	});

	it('converts fever threshold 100.4°F to 38°C', () => {
		expect(fahrenheitToCelsius(100.4)).toBeCloseTo(38.0, 1);
	});

	it('converts 37°C back to 98.6°F', () => {
		expect(celsiusToFahrenheit(37)).toBeCloseTo(98.6, 1);
	});

	it('converts 0°C back to 32°F', () => {
		expect(celsiusToFahrenheit(0)).toBeCloseTo(32, 1);
	});

	it('round-trips correctly', () => {
		expect(celsiusToFahrenheit(fahrenheitToCelsius(72))).toBeCloseTo(72, 5);
	});
});
