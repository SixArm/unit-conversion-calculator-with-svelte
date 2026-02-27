import { describe, it, expect } from 'vitest';
import { mgdlToMmol, mmolToMgdl } from './blood-glucose';

describe('blood glucose conversions', () => {
	it('converts normal fasting 100 mg/dL to 5.55 mmol/L', () => {
		expect(mgdlToMmol(100)).toBeCloseTo(5.55, 1);
	});

	it('converts diabetic threshold 126 mg/dL to 6.99 mmol/L', () => {
		expect(mgdlToMmol(126)).toBeCloseTo(6.99, 1);
	});

	it('converts hypoglycemia 70 mg/dL to 3.89 mmol/L', () => {
		expect(mgdlToMmol(70)).toBeCloseTo(3.89, 1);
	});

	it('converts 5.5 mmol/L back to ~99.1 mg/dL', () => {
		expect(mmolToMgdl(5.5)).toBeCloseTo(99.1, 0);
	});

	it('converts 7.0 mmol/L back to ~126.1 mg/dL', () => {
		expect(mmolToMgdl(7.0)).toBeCloseTo(126.13, 0);
	});

	it('round-trips correctly', () => {
		expect(mmolToMgdl(mgdlToMmol(120))).toBeCloseTo(120, 5);
	});
});
