import type {
  TaxYearConfigUk,
  TaxYearConfigScotland,
} from '../TaxYearConfig.js';
import {
  TAX_YEARS,
  StudentLoanPlan,
} from '../types.js';

// "The employer page" below is HMRC, Rates and thresholds for employers 2024
// to 2025, read 12 Dec 2026:
// https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2024-to-2025

const YEAR = TAX_YEARS.Y2024_25;

// The employer page gives the £12,570. The £100,000 is the Income Tax Act
// 2007 s.35(2)'s: https://www.legislation.gov.uk/ukpga/2007/3/section/35
const PERSONAL_ALLOWANCE = 12570;
const PERSONAL_ALLOWANCE_TAPER_START = 100000;

// The thresholds and rates are the employer page's.
const NATIONAL_INSURANCE = {
  primaryThreshold: 12570,
  upperEarningsLimit: 50270,
  mainRate: 0.08,
  upperRate: 0.02,
} as const;

// DWP, review of the earnings trigger and qualifying earnings band for
// 2024/25, 6 Feb 2024:
// https://www.gov.uk/government/publications/automatic-enrolment-review-of-the-earnings-trigger-and-qualifying-earnings-band-for-202425/review-of-the-automatic-enrolment-earnings-trigger-and-qualifying-earnings-band-for-202425-supporting-analysis
const QUALIFYING_EARNINGS = {
  lowerThreshold: 6240,
  upperThreshold: 50270,
} as const;

// The thresholds and rates are the employer page's. Plan 5 is null because
// nothing is repaid on one "on or before 5th April 2026": Education (Student
// Loans) (Repayment) Regulations 2009 reg 15(2BA),
// https://www.legislation.gov.uk/uksi/2009/470/regulation/15
const STUDENT_LOANS = {
  [StudentLoanPlan.Plan1]: {
    annualThreshold: 24990, rate: 0.09,
  },
  [StudentLoanPlan.Plan2]: {
    annualThreshold: 27295, rate: 0.09,
  },
  [StudentLoanPlan.Plan4]: {
    annualThreshold: 31395, rate: 0.09,
  },
  [StudentLoanPlan.Plan5]: null,
  [StudentLoanPlan.Postgraduate]: {
    annualThreshold: 21000, rate: 0.06,
  },
} as const;

// HMRC, Pension schemes rates, updated 6 Apr 2026:
// https://www.gov.uk/government/publications/rates-and-allowances-pension-schemes/pension-schemes-rates
const ANNUAL_ALLOWANCE = {
  standard: 60000,
  moneyPurchase: 10000,
  adjustedIncomeLimit: 260000,
  thresholdIncomeLimit: 200000,
  taperFloor: 10000,
} as const;

/** rUK tax year 2024-25. The bands are the employer page's. */
export const TaxYear2024: TaxYearConfigUk = {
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

/** Scottish tax year 2024-25 (6 bands). The bands are the employer page's,
 *  net of the Personal Allowance as it prints them. */
export const TaxYear2024Scotland: TaxYearConfigScotland =
  {
    region: 'scotland',
    year: YEAR,
    isProvisional: false,
    personalAllowance: PERSONAL_ALLOWANCE,
    personalAllowanceTaperStart:
      PERSONAL_ALLOWANCE_TAPER_START,
    incomeTaxBands: [
      {
        name: 'Starter Rate',
        rate: 0.19,
        min: 0,
        max: 2306,
      },
      {
        name: 'Basic Rate',
        rate: 0.2,
        min: 2306,
        max: 13991,
      },
      {
        name: 'Intermediate Rate',
        rate: 0.21,
        min: 13991,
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
