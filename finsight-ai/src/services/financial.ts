import { INDICATORS, PERIODS, SERIES, YEARS, type IndKey } from '../mocks/data';
import { INSTITUTIONS } from '../mocks/institutions';
import type { PeriodId } from '../types';

export const financialInstitutions = INSTITUTIONS.filter(({ availability }) => availability === 'demo');
export const financialIndicators = Object.entries(INDICATORS).map(([id, meta]) => ({ id: id as IndKey, ...meta }));

export function getFinancialSeries(indicator: IndKey, period: PeriodId, institutions: string[]) {
  const from = PERIODS.find(({ id }) => id === period)?.from ?? 0;
  const years = YEARS.slice(from);
  const series = institutions.flatMap((id) => {
    const institution = financialInstitutions.find((item) => item.id === id);
    const values = SERIES[indicator][id];
    return institution && values ? [{ name: institution.name, values: values.slice(from) }] : [];
  });
  return { years, series, meta: INDICATORS[indicator] };
}
