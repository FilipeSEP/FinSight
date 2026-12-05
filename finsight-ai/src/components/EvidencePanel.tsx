import type { Evidence } from '../types';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
interface Props { items: Evidence[]; hl: number | null; loading: boolean; onPick(id: number): void }
export function EvidencePanel({ items, hl, loading, onPick }: Props) {
  return (
    <aside className="ev" aria-label="Fontes e evidências">
      <h3><Icon n="file" />Fontes e evidências</h3>
      <p className="tag">Todos os documentos e trechos são fictícios.</p>
      {!loading && (items.length ? items.map((e) => (
        <div key={e.id} id={`ev${e.id}`} tabIndex={-1} className={`card ${hl === e.id ? 'on' : ''}`} onClick={() => onPick(e.id)}>
          <span className="n">[{e.id}]</span><b>{e.title}</b>
          <div style={{ fontSize: 12.5, color: 'var(--mut)' }}>{e.institution} · {e.docType}<br />{e.period} · {e.locator}</div>
          <blockquote>{e.excerpt}</blockquote>
          {e.documentId && <Link className="src" to={`/documentos?${new URLSearchParams({ doc: e.documentId, trecho: e.sectionId ?? '' })}`}><Icon n="file" />Consultar fonte de exemplo</Link>}
        </div>
      )) : <p style={{ color: 'var(--mut)' }}>Nenhuma evidência recuperada para esta pergunta.</p>)}
    </aside>
  );
}
