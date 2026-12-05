import { Link } from 'react-router-dom';
import type { Answer, Block } from '../types';
import { Chart } from './Chart';
import { FinancialTable } from './FinancialTable';
interface Props { answer: Answer; onRef(n: number): void }
function BlockView({ b, onRef }: { b: Block; onRef(n: number): void }) {
  switch (b.kind) {
    case 'heading': return <h2>{b.text}</h2>;
    case 'paragraph': return <p>{b.segments.map((s, i) => typeof s === 'string' ? s
      : <sup key={i}><button className="ref" type="button" aria-label={`Ver evidência ${s.ref}`} onClick={() => onRef(s.ref)}>[{s.ref}]</button></sup>)}</p>;
    case 'chart': return <Chart b={b} />;
    case 'table': return <FinancialTable head={b.head} rows={b.rows} label="Valores da resposta simulada" />;
    case 'method': return <div className="meta">{b.items.map(([k, v]) => <div key={k}><b>{k}:</b> {v}</div>)}</div>;
  }
}
export function AnswerView({ answer, onRef }: Props) {
  if (answer.status !== 'ok')
    return (
      <div className="state">
        <h2 style={{ font: '500 22px var(--serif)' }}>{answer.title}</h2>
        <p>{answer.notice}</p>
        {answer.status === 'planned-case-study' && <p><Link to="/estudos-de-caso" style={{ color: 'var(--acc-t)' }}>Abrir estudos de caso</Link></p>}
        <p className="tag">Estado de interface demonstrativo.</p>
      </div>
    );
  return <div className="rep">{answer.blocks.map((b, i) => <BlockView key={i} b={b} onRef={onRef} />)}</div>;
}
