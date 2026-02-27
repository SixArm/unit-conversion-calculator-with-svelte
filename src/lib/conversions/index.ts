export type { ConversionUnit, ConversionPair } from './types';
export { temperatureConversion } from './temperature';
export { weightConversion } from './weight';
export { inchCmConversion, feetMeterConversion } from './length';
export { flozMlConversion, gallonLiterConversion } from './volume';
export { bloodGlucoseConversion } from './blood-glucose';

import type { ConversionPair } from './types';
import { temperatureConversion } from './temperature';
import { weightConversion } from './weight';
import { inchCmConversion, feetMeterConversion } from './length';
import { flozMlConversion, gallonLiterConversion } from './volume';
import { bloodGlucoseConversion } from './blood-glucose';

export const allConversions: ConversionPair[] = [
	temperatureConversion,
	weightConversion,
	inchCmConversion,
	feetMeterConversion,
	flozMlConversion,
	gallonLiterConversion,
	bloodGlucoseConversion
];
