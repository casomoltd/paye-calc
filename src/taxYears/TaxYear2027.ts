import type {
  TaxYearConfigUk,
  TaxYearConfigScotland,
} from '../TaxYearConfig.js';
import {
  TAX_YEARS,
  StudentLoanPlan,
} from '../types.js';

// "Annex A" below is HM Treasury, Budget 2026 overview of tax legislation
// and rates, Annex A: rates and allowances, its 2027 to 2028 column,
// updated 5 Nov 2026 and read 12 Dec 2026:
// https://www.gov.uk/government/publications/budget-2026-overview-of-tax-legislation-and-rates-ootlar/annex-a-rates-and-allowances

const YEAR = TAX_YEARS.Y2027_28;

// Annex A: "Personal allowance", £12,570, and "Income limit for Personal
// Allowance", £100,000. The Pension Tax Allowance that starts this year, for
// people who've reached State Pension age by its end, isn't modelled: in
// full up to £13,037 of income and gone by £13,319, in Annex A and explained at
// https://www.gov.uk/government/publications/pension-tax-allowance-explainer/pension-tax-allowance-explainer
const PERSONAL_ALLOWANCE = 12570;
const PERSONAL_ALLOWANCE_TAPER_START = 100000;

// Annex A gives the rates, 8% and 2%, and the weekly thresholds, £242 and
// £967. The yearly ones are held at their 2026-27 level to 2030-31: HMRC,
// "Income Tax: Maintaining the Personal Allowance and the basic rate limit
// for Income Tax, and equivalent National Insurance contributions
// thresholds until 5 April 2031", 26 Nov 2025:
// https://www.gov.uk/government/publications/maintaining-income-tax-and-equivalent-national-insurance-contributions-thresholds-until-5-april-2031
const NATIONAL_INSURANCE = {
  primaryThreshold: 12570,
  upperEarningsLimit: 50270,
  mainRate: 0.08,
  upperRate: 0.02,
} as const;

// DWP, "Review of the Automatic Enrolment Earnings Trigger and Qualifying
// Earnings Band for 2027 to 2028", 3 Nov 2026:
// https://www.gov.uk/government/publications/review-of-the-automatic-enrolment-earnings-trigger-and-qualifying-earnings-band-for-2027-to-2028
const QUALIFYING_EARNINGS = {
  lowerThreshold: 6240,
  upperThreshold: 50270,
} as const;

// The rates: Education (Student Loans) (Repayment) Regulations 2009 reg 44,
// https://www.legislation.gov.uk/uksi/2009/470/regulation/44
const STUDENT_LOANS = {
  // Department for Education, 10 Aug 2026:
  // https://www.gov.uk/government/news/student-loans-interest-rates-and-repayment-threshold-announcement--7
  [StudentLoanPlan.Plan1]: {
    annualThreshold: 28005, rate: 0.09,
  },
  // Plans 2 and 5 and the postgraduate loan ("Plan 3"): Department for
  // Education, 12 Nov 2026:
  // https://www.gov.uk/government/news/student-loans-repayment-threshold-announcement
  [StudentLoanPlan.Plan2]: {
    annualThreshold: 29385, rate: 0.09,
  },
  // Worked from the regulation, as no announcement was found on 12 Dec 2026;
  // replace it with the published figure once there is one. The Repayment of
  // Student Loans (Scotland) Regulations 2000 reg 2 raises the year before's
  // threshold by the RPI increase between two Marches, rounded up to £5:
  // https://www.legislation.gov.uk/ssi/2000/110/regulation/2
  // £33,795 × 1.041 is £35,180.60, so £35,185. The index (ONS CHAW) went
  // from 395.3 in March 2025 to 411.4 in March 2026, 4.1% to the one decimal
  // place that reproduces the published Plan 4 figure for 2026-27 and the
  // published Plan 1 figures for 2026-27 and 2027-28; unrounded, it misses
  // all three by £5. Plan 1's announcement, above, gives RPI as 4.1% too.
  [StudentLoanPlan.Plan4]: {
    annualThreshold: 35185, rate: 0.09,
  },
  [StudentLoanPlan.Plan5]: {
    annualThreshold: 26025, rate: 0.09,
  },
  [StudentLoanPlan.Postgraduate]: {
    annualThreshold: 21000, rate: 0.06,
  },
} as const;

// Annex A gives the £60,000, £10,000 and £260,000. The threshold income
// gate (£260,000 less the standard allowance) and the £10,000 floor are the
// Finance Act 2004 s.228ZA's, for 2023-24 "and subsequent tax years":
// https://www.legislation.gov.uk/ukpga/2004/12/section/228ZA
const ANNUAL_ALLOWANCE = {
  standard: 60000,
  moneyPurchase: 10000,
  adjustedIncomeLimit: 260000,
  thresholdIncomeLimit: 200000,
  taperFloor: 10000,
} as const;

/**
 * rUK tax year 2027-28. The bands and rates are Annex A's, for earnings:
 * from this year property and savings income have higher rates of their own,
 * which this library doesn't model. The bands don't change from 2026-27, so
 * they aren't provisional, though a Finance Act has still to charge the tax.
 */
export const TaxYear2027: TaxYearConfigUk = {
  region: 'rUK',
  year: YEAR,
  isProvisional: false,
  personalAllowance: PERSONAL_ALLOWANCE,
  personalAllowanceTaperStart:
    PERSONAL_ALLOWANCE_TAPER_START,
  incomeTaxBands: [
    {
      name: 'Basic Rate',
      rate: 0.2,
      min: 0,
      max: 37700,
    },
    {
      name: 'Higher Rate',
      rate: 0.4,
      min: 37700,
      max: 125140,
    },
    {
      name: 'Additional Rate',
      rate: 0.45,
      min: 125140,
      max: Infinity,
    },
  ],
  nationalInsurance: NATIONAL_INSURANCE,
  qualifyingEarnings: QUALIFYING_EARNINGS,
  studentLoanThresholds: STUDENT_LOANS,
  annualAllowance: ANNUAL_ALLOWANCE,
};

/**
 * Scottish tax year 2027-28 (6 bands). The bands are the draft Scottish Rate
 * Resolution's, net of the Personal Allowance as it prints them, for
 * earnings: its higher rates on property income aren't modelled. Scottish
 * Government, 3 Dec 2026:
 * https://www.gov.scot/publications/scottish-rate-resolution-2027-2028-draft-motion-explanatory-note/
 *
 * They're provisional until the Scottish Parliament passes the resolution,
 * which it must before 6 April 2027. Then check them against the resolution
 * as passed and set `isProvisional` to false, here and in the README's table.
 */
export const TaxYear2027Scotland: TaxYearConfigScotland =
  {
    region: 'scotland',
    year: YEAR,
    isProvisional: true,
    personalAllowance: PERSONAL_ALLOWANCE,
    personalAllowanceTaperStart:
      PERSONAL_ALLOWANCE_TAPER_START,
    incomeTaxBands: [
      {
        name: 'Starter Rate',
        rate: 0.19,
        min: 0,
        max: 4106,
      },
      {
        name: 'Basic Rate',
        rate: 0.2,
        min: 4106,
        max: 17547,
      },
      {
        name: 'Intermediate Rate',
        rate: 0.21,
        min: 17547,
        max: 31092,
      },
      {
        name: 'Higher Rate',
        rate: 0.42,
        min: 31092,
        max: 62430,
      },
      {
        name: 'Advanced Rate',
        rate: 0.45,
        min: 62430,
        max: 125140,
      },
      {
        name: 'Top Rate',
        rate: 0.48,
        min: 125140,
        max: Infinity,
      },
    ],
    nationalInsurance: NATIONAL_INSURANCE,
    qualifyingEarnings: QUALIFYING_EARNINGS,
    studentLoanThresholds: STUDENT_LOANS,
    annualAllowance: ANNUAL_ALLOWANCE,
  };
