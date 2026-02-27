import type { ConversionPair } from './types';

export function fluidOuncesToMilliliters(floz: number): number {
	return floz * 29.5735295625;
}

export function millilitersToFluidOunces(ml: number): number {
	return ml / 29.5735295625;
}

export function gallonsToLiters(gal: number): number {
	return gal * 3.785411784;
}

export function litersToGallons(l: number): number {
	return l / 3.785411784;
}

export const flozMlConversion: ConversionPair = {
	id: 'floz-milliliters',
	categoryKey: 'category_volume',
	from: { id: 'floz', labelKey: 'unit_floz', symbol: 'fl oz' },
	to: { id: 'milliliters', labelKey: 'unit_milliliters', symbol: 'mL' },
	convert: fluidOuncesToMilliliters,
	convertBack: millilitersToFluidOunces,
	precision: 1
};

export const gallonLiterConversion: ConversionPair = {
	id: 'gallons-liters',
	categoryKey: 'category_volume',
	from: { id: 'gallons', labelKey: 'unit_gallons', symbol: 'gal' },
	to: { id: 'liters', labelKey: 'unit_liters', symbol: 'L' },
	convert: gallonsToLiters,
	convertBack: litersToGallons,
	precision: 2
};
