// Student loan repayments on the plans whose threshold moves in 2027-28: 1,
// 4 and 5. Worked by hand from the thresholds cited in
// `src/taxYears/TaxYear2027.ts`: £50,000 nets £39,521.40 before a loan.
// Apart from `single-plan.ts` because that file is at the length limit.

import {StudentLoanPlan} from '../../../../src/types';
import type {Scenario} from '../../../scenario';

export const MOVED_THRESHOLDS_2027_28 = [
  {
    case: '£50,000, Plan 1 loan, 2027-28: repays 9% of pay over £28,005',
    given: {
      year: '2027-28',
      region: 'rUK',
      gross: 50_000,
      loans: [StudentLoanPlan.Plan1],
    },
    expect: {
      studentLoan:  1_979.55,
      net:         37_541.85,
    },
  },
  {
    case: '£50,000, Plan 4 loan, 2027-28: repays 9% of pay over £35,185',
    given: {
      year: '2027-28',
      region: 'rUK',
      gross: 50_000,
      loans: [StudentLoanPlan.Plan4],
    },
    expect: {
      studentLoan:  1_333.35,
      net:         38_188.05,
    },
  },
  {
    case: '£50,000, Plan 5 loan, 2027-28: repays 9% of pay over £26,025',
    given: {
      year: '2027-28',
      region: 'rUK',
      gross: 50_000,
      loans: [StudentLoanPlan.Plan5],
    },
    expect: {
      studentLoan:  2_157.75,
      net:         37_363.65,
    },
  },
] as const satisfies readonly Scenario[];
