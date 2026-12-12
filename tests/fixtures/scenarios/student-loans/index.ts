import type {Scenario} from '../../../scenario';
import {MOVED_THRESHOLDS_2027_28} from './moved-thresholds-2027-28';
import {SINGLE_PLAN} from './single-plan';
import {TWO_PLANS} from './two-plans';

/** The tables by how many plans repay at once, and the year that moved
 *  three plans' thresholds. */
export const STUDENT_LOANS: Readonly<Record<string, readonly Scenario[]>> = {
  'one plan': SINGLE_PLAN,
  'one plan, 2027-28': MOVED_THRESHOLDS_2027_28,
  'two plans': TWO_PLANS,
};
