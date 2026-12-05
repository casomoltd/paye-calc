// Where a gross range sits against the allowance taper and the income tax
// bands. These test position, not the figures: every boundary is read off
// the year's own config (the taper's start and end, the higher-rate
// threshold, a band's bounds), so the tests hold whatever the year's
// figures, which the config's own sources and tests pin.

import {describe, expect, it} from 'vitest';
import {
  higherRateThreshold,
  personalAllowanceTaperEnd,
  taperPosition,
  taxBandByName,
  taxBandsSpanned,
} from '../src/TaxYearConfig';
import {getTaxYearConfig} from '../src/taxYears';
import {
  TAPER_POSITIONS,
  TAX_BAND_NAMES,
  TAX_REGIONS,
  TAX_YEARS,
  taxYear,
} from '../src/types';

const Y2026_27 = taxYear(TAX_YEARS.Y2026_27);
const RUK = getTaxYearConfig(Y2026_27, TAX_REGIONS.rUK);
const SCOTLAND = getTaxYearConfig(Y2026_27, TAX_REGIONS.scotland);
const START = RUK.personalAllowanceTaperStart;
const END = personalAllowanceTaperEnd(RUK);
const HIGHER = higherRateThreshold(RUK);

describe('taperPosition', () => {
  it.each([
    [START - 10_000, START - 1_000, TAPER_POSITIONS.below],
    [START - 5_000, START + 5_000, TAPER_POSITIONS.entering],
    [START - 10_000, END + 5_000, TAPER_POSITIONS.spanning],
    [START + 1_000, END - 1_000, TAPER_POSITIONS.inside],
    [END - 5_000, END + 5_000, TAPER_POSITIONS.leaving],
    [END + 1_000, END + 15_000, TAPER_POSITIONS.above],
  ])('%i to %i is %s', (min, max, position) => {
    expect(taperPosition(RUK, {min, max})).toBe(position);
  });

  it('a range ending exactly at the taper\'s start is below it', () => {
    expect(taperPosition(RUK, {min: START - 10_000, max: START}))
      .toBe(TAPER_POSITIONS.below);
  });

  it('the taper\'s own start to end is inside it', () => {
    expect(taperPosition(RUK, {min: START, max: END}))
      .toBe(TAPER_POSITIONS.inside);
  });

  it('refuses an inverted range', () => {
    expect(() => taperPosition(RUK, {min: END, max: START}))
      .toThrow(RangeError);
  });
});

describe('taxBandsSpanned', () => {
  const names = (min: number, max: number, config = RUK) =>
    taxBandsSpanned(config, {min, max}).map((b) => b.name);

  it('a range below the higher-rate threshold spans the basic rate alone',
    () => {
      expect(names(HIGHER - 20_000, HIGHER - 10_000))
        .toEqual([TAX_BAND_NAMES.basicRate]);
    });

  it('a range across the higher-rate threshold spans the basic and higher '
    + 'rates', () => {
    expect(names(HIGHER - 5_000, HIGHER + 5_000)).toEqual([
      TAX_BAND_NAMES.basicRate, TAX_BAND_NAMES.higherRate,
    ]);
  });

  it('the additional rate starts at the taper\'s end, on gross', () => {
    // Above the taper's start the allowance shrinks by £1 for every £2, so
    // the additional rate's lower bound is reached at the taper's end. The
    // statutory allowance plus that bound sits higher; the gross between
    // the two is where reading the untapered allowance would go wrong.
    const additional = taxBandByName(RUK, TAX_BAND_NAMES.additionalRate);
    const untaperedStart = RUK.personalAllowance + additional.min;
    expect(names(START, END - 1)).toEqual([TAX_BAND_NAMES.higherRate]);
    expect(names(END + 1, untaperedStart - 1))
      .toEqual([TAX_BAND_NAMES.additionalRate]);
  });

  it('reads the region\'s own bands: Scotland\'s intermediate rate', () => {
    const band = taxBandByName(SCOTLAND, TAX_BAND_NAMES.intermediateRate);
    const gross = SCOTLAND.personalAllowance + (band.min + band.max) / 2;
    expect(names(gross, gross + 1, SCOTLAND))
      .toEqual([TAX_BAND_NAMES.intermediateRate]);
  });

  it('refuses an inverted range', () => {
    expect(() => taxBandsSpanned(RUK, {min: HIGHER + 5_000, max: HIGHER}))
      .toThrow(RangeError);
  });
});
