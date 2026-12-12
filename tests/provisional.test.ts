// Which published bands are still a proposal. The list is typed out, so a
// year added as provisional, or settled, has to be stated here as well as in
// its config.

import {expect, it} from 'vitest';
import {availableTaxYears, getTaxYearConfig} from '../src/taxYears';
import {TAX_REGIONS} from '../src/types';

it('marks only Scotland 2027-28 as provisional', () => {
  const provisional = availableTaxYears.flatMap((year) =>
    Object.values(TAX_REGIONS)
      .filter((region) => getTaxYearConfig(year, region).isProvisional)
      .map((region) => `${region} ${year}`));
  expect(provisional).toEqual(['scotland 2027-28']);
});
