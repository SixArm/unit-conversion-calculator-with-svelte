import type { ConversionPair } from './types';

export function inchesToCentimeters(inches: number): number {
	return inches * 2.54;
}

export function centimetersToInches(cm: number): number {
	return cm / 2.54;
}

export function feetToMeters(ft: number): number {
	return ft * 0.3048;
}

export function metersToFeet(m: number): number {
	return m / 0.3048;
}

export const inchCmConversion: ConversionPair = {
	id: 'inches-centimeters',
	categoryKey: 'category_length',
	from: { id: 'inches', labelKey: 'unit_inches', symbol: 'in' },
	to: { id: 'centimeters', labelKey: 'unit_centimeters', symbol: 'cm' },
	convert: inchesToCentimeters,
	convertBack: centimetersToInches,
	precision: 2
};

export const feetMeterConversion: ConversionPair = {
	id: 'feet-meters',
	categoryKey: 'category_length',
	from: { id: 'feet', labelKey: 'unit_feet', symbol: 'ft' },
	to: { id: 'meters', labelKey: 'unit_meters', symbol: 'm' },
	convert: feetToMeters,
	convertBack: metersToFeet,
	precision: 2
};
