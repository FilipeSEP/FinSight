import { useState } from 'react';
import type { Block } from '../types';
import { fmt } from '../utils/format';

type ChartBlock = Extract<Block, { kind: 'chart' }>;
const colors = ['var(--acc-t)', 'var(--gold)'];

export function Chart({ b, interactive = false }: { b: ChartBlock; interactive?: boolean }) {
  const [activeYear, setActiveYear] = useState(b.years[0]);
  const width = 640, height = 220, left = 58;
  const all = b.series.flatMap(({ values }) => values);
  if (!b.years.length || !all.length) return <p>Não há pontos para exibir.</p>;
  const low = Math.min(...all), high = Math.max(...all);
  const padding = (high - low) * 0.08 || Math.abs(high) * 0.05 || 1;
  const min = low - padding, max = high + padding;
  const x = (index: number) => b.years.length === 1 ? width / 2 : left + index * (width - left - 24) / (b.years.length - 1);
  const y = (value: number) => height - 27 - (value - min) / (max - min) * (height - 50);
  const activeIndex = Math.max(b.years.indexOf(activeYear), 0);

  return (
    <figure className="chart-figure">
      <svg className="chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Séries anuais fictícias, em ${b.unit}. Os valores também estão na tabela.`}>
        {[0, 1, 2, 3].map((tick) => {
          const value = min + (max - min) * tick / 3;
          return <g key={tick}><line x1={left} x2={width - 8} y1={y(value)} y2={y(value)} stroke="var(--line)" /><text x={0} y={y(value) + 4}>{fmt(value)}</text></g>;
        })}
        {interactive && <line x1={x(activeIndex)} x2={x(activeIndex)} y1={14} y2={height - 28} stroke="var(--mut)" strokeDasharray="3 4" />}
        {b.years.map((year, index) => <text key={year} x={x(index)} textAnchor="middle" y={height - 6}>{year}</text>)}
        {b.series.map(({ name, values }, seriesIndex) => (
          <g key={name}>
            <polyline fill="none" stroke={colors[seriesIndex % colors.length]} strokeWidth={2} strokeDasharray={seriesIndex ? '5 3' : undefined} points={values.map((value, index) => `${x(index)},${y(value)}`).join(' ')} />
            {values.map((value, index) => <circle key={b.years[index]} onPointerDown={interactive ? () => setActiveYear(b.years[index]) : undefined} cx={x(index)} cy={y(value)} r={interactive && index === activeIndex ? 6 : 4} fill={colors[seriesIndex % colors.length]}>
              <title>{`${name} · ${b.years[index]} · ${fmt(value)} ${b.unit}`}</title>
            </circle>)}
          </g>
        ))}
      </svg>
      <figcaption className="chart-legend">
        {b.series.map(({ name }, index) => <span key={name}><span aria-hidden="true" style={{ color: colors[index % colors.length] }}>{index ? '– – ' : '— '}</span>{name}</span>)}
      </figcaption>
      {interactive && <div className="chart-details">
        <label>Ano no gráfico <select value={b.years[activeIndex]} onChange={(event) => setActiveYear(Number(event.target.value))}>
          {b.years.map((year) => <option key={year}>{year}</option>)}
        </select></label>
        <output>{b.series.map(({ name, values }) => `${name}: ${fmt(values[activeIndex])} ${b.unit}`).join(' · ')}</output>
      </div>}
    </figure>
  );
}
