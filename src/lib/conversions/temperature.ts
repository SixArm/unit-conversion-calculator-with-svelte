import type { ConversionPair } from './types';

export function fahrenheitToCelsius(f: number): number {
	return ((f - 32) * 5) / 9;
}

export function celsiusToFahrenheit(c: number): number {
	return (c * 9) / 5 + 32;
}

export const temperatureConversion: ConversionPair = {
	id: 'fahrenheit-celsius',
	categoryKey: 'category_temperature',
	from: { id: 'fahrenheit', labelKey: 'unit_fahrenheit', symbol: '°F' },
	to: { id: 'celsius', labelKey: 'unit_celsius', symbol: '°C' },
	convert: fahrenheitToCelsius,
	convertBack: celsiusToFahrenheit,
	precision: 1
};
