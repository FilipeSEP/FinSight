import { useState } from 'react';
import { Chart } from '../components/Chart';
import { FinancialTable } from '../components/FinancialTable';
import { periodOptions } from '../services/api';
import { financialIndicators, financialInstitutions, getFinancialSeries } from '../services/financial';
import type { PeriodId } from '../types';
import { fmt, pct } from '../utils/format';

export default function Financial({ compare = false }: { compare?: boolean }) {
  const [indicatorId, setIndicator] = useState(financialIndicators[0].id);
  const [period, setPeriod] = useState<PeriodId>('2020-2024');
  const [first, setFirst] = useState(financialInstitutions[0].id);
  const [second, setSecond] = useState(financialInstitutions[1].id);
  const { years, series, meta } = getFinancialSeries(indicatorId, period, compare ? [first, second] : [first]);
  const difference = compare ? `Diferença (${meta.unit})` : 'Variação anual';
  const rows = years.map((year, index) => {
    const values = series.map(({ values }) => values[index]);
    const previous = series[0].values[index - 1];
    const variation = compare ? fmt(values[0] - values[1]) : previous ? pct(values[0] / previous - 1) : '—';
    return [String(year), ...values.map((value) => fmt(value)), variation];
  });

  function exportCsv() {
    const records = years.flatMap((year, index) => series.map(({ name, values }) =>
      [year, name, meta.label, fmt(values[index]), meta.unit, 'Consolidado', meta.period, 'Fictício'].join(';')
    ));
    const blob = new Blob(['\uFEFF', ['Ano;Instituição;Indicador;Valor;Unidade;Escopo;Base contábil;Natureza', ...records].join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `finsight-${indicatorId}-${period}.csv`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="area">
      <h1>{compare ? 'Comparador financeiro' : 'Explorador financeiro'}</h1>
      <p className="lede">Séries anuais fictícias para explorar indicadores consolidados.</p>
      <div className="filters">
        <label>{compare ? 'Primeira instituição' : 'Instituição'}
          <select value={first} onChange={(event) => {
            const next = event.target.value;
            if (next === second) setSecond(first);
            setFirst(next);
          }}>{financialInstitutions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select>
        </label>
        {compare && <label>Segunda instituição
          <select value={second} onChange={(event) => {
            const next = event.target.value;
            if (next === first) setFirst(second);
            setSecond(next);
          }}>{financialInstitutions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}</select>
        </label>}
        <label>Indicador<select value={indicatorId} onChange={(event) => setIndicator(event.target.value as typeof indicatorId)}>
          {financialIndicators.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select></label>
        <label>Período<select value={period} onChange={(event) => setPeriod(event.target.value as PeriodId)}>
          {periodOptions().map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select></label>
        {!compare && <button className="go" onClick={exportCsv}>Exportar CSV</button>}
      </div>
      <div className="area-panel">
        <h2>{meta.label}</h2>
        <Chart key={`${indicatorId}-${period}-${first}-${second}`} b={{ kind: 'chart', unit: meta.unit, years, series }} interactive />
        <FinancialTable label={meta.label} head={['Ano', ...series.map(({ name }) => `${name} (${meta.unit})`), difference]} rows={rows} />
      </div>
      <div className="meta">
        <h2>Definição e metodologia</h2>
        <p><strong>{meta.unit} · Consolidado · {meta.period}</strong></p>
        <p>{meta.note} {meta.method}.</p>
        <p>{compare ? 'Diferença calculada pela subtração da segunda série da primeira.' : 'Variação anual calculada em relação ao ano anterior do recorte, quando disponível.'}</p>
      </div>
    </section>
  );
}
