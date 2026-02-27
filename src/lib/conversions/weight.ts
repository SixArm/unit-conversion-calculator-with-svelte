import type { ConversionPair } from './types';

export function poundsToKilograms(lb: number): number {
	return lb * 0.45359237;
}

export function kilogramsToPounds(kg: number): number {
	return kg / 0.45359237;
}

export const weightConversion: ConversionPair = {
	id: 'pounds-kilograms',
	categoryKey: 'category_weight',
	from: { id: 'pounds', labelKey: 'unit_pounds', symbol: 'lb' },
	to: { id: 'kilograms', labelKey: 'unit_kilograms', symbol: 'kg' },
	convert: poundsToKilograms,
	convertBack: kilogramsToPounds,
	precision: 2
};
