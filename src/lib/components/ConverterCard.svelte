<script lang="ts">
	import * as m from '$lib/paraglide/messages.js';
	import type { ConversionPair } from '$lib/conversions';

	interface Props {
		pair: ConversionPair;
	}

	let { pair }: Props = $props();

	const labelLookup: Record<string, () => string> = {
		category_temperature: m.category_temperature,
		category_weight: m.category_weight,
		category_length: m.category_length,
		category_volume: m.category_volume,
		category_blood_glucose: m.category_blood_glucose,
		unit_fahrenheit: m.unit_fahrenheit,
		unit_celsius: m.unit_celsius,
		unit_pounds: m.unit_pounds,
		unit_kilograms: m.unit_kilograms,
		unit_inches: m.unit_inches,
		unit_centimeters: m.unit_centimeters,
		unit_feet: m.unit_feet,
		unit_meters: m.unit_meters,
		unit_floz: m.unit_floz,
		unit_milliliters: m.unit_milliliters,
		unit_gallons: m.unit_gallons,
		unit_liters: m.unit_liters,
		unit_mgdl: m.unit_mgdl,
		unit_mmol: m.unit_mmol
	};

	function t(key: string): string {
		return labelLookup[key]?.() ?? key;
	}

	let inputValue = $state('');
	let isReversed = $state(false);

	let result = $derived.by(() => {
		const num = parseFloat(inputValue);
		if (isNaN(num)) return '';
		const converted = isReversed ? pair.convertBack(num) : pair.convert(num);
		return converted.toFixed(pair.precision);
	});

	let fromUnit = $derived(isReversed ? pair.to : pair.from);
	let toUnit = $derived(isReversed ? pair.from : pair.to);

	function swap() {
		const previousResult = result;
		isReversed = !isReversed;
		inputValue = previousResult;
	}
</script>

<div class="card bg-base-100 shadow-md">
	<div class="card-body gap-4">
		<h2 class="card-title text-sm font-semibold uppercase tracking-wide opacity-70">
			{t(pair.categoryKey)}
		</h2>

		<div class="flex flex-col gap-3">
			<label class="floating-label">
				<span>{t(fromUnit.labelKey)} ({fromUnit.symbol})</span>
				<input
					type="number"
					class="input input-bordered w-full"
					placeholder={m.input_placeholder()}
					bind:value={inputValue}
					inputmode="decimal"
					step="any"
				/>
			</label>

			<div class="flex justify-center">
				<button
					class="btn btn-circle btn-ghost btn-sm"
					onclick={swap}
					aria-label={m.swap_units()}
					title={m.swap_units()}
				>
					⇅
				</button>
			</div>

			<label class="floating-label">
				<span>{t(toUnit.labelKey)} ({toUnit.symbol})</span>
				<input
					type="text"
					class="input input-bordered w-full"
					value={result}
					readonly
				/>
			</label>
		</div>
	</div>
</div>
