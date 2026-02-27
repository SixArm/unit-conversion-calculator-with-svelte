export interface ConversionUnit {
	id: string;
	labelKey: string;
	symbol: string;
}

export interface ConversionPair {
	id: string;
	categoryKey: string;
	from: ConversionUnit;
	to: ConversionUnit;
	convert: (value: number) => number;
	convertBack: (value: number) => number;
	precision: number;
}
