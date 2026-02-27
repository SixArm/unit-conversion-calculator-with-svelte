import type { ConversionPair } from './types';

export function mgdlToMmol(mgdl: number): number {
	return mgdl / 18.0182;
}

export function mmolToMgdl(mmol: number): number {
	return mmol * 18.0182;
}

export const bloodGlucoseConversion: ConversionPair = {
	id: 'mgdl-mmol',
	categoryKey: 'category_blood_glucose',
	from: { id: 'mgdl', labelKey: 'unit_mgdl', symbol: 'mg/dL' },
	to: { id: 'mmol', labelKey: 'unit_mmol', symbol: 'mmol/L' },
	convert: mgdlToMmol,
	convertBack: mmolToMgdl,
	precision: 2
};
