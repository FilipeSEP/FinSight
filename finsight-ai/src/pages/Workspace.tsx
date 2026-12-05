import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AnswerView } from '../components/AnswerView';
import { EvidencePanel } from '../components/EvidencePanel';
import { Icon } from '../components/Icon';
import { useUi } from '../hooks/ui';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { askQuestion, institutionOptions, isPeriodId, periodOptions } from '../services/api';
import type { Answer, HistoryItem } from '../types';
export default function Workspace() {
  const [sp] = useSearchParams(), nav = useNavigate(), { ctxCollapsed } = useUi();
  const text = sp.get('q')?.trim() ?? '';
  const inst = sp.get('i') ?? 'itau-bradesco';
  const selectedPeriod = sp.get('p');
  const per = isPeriodId(selectedPeriod) ? selectedPeriod : '2020-2024';
  const [ans, setAns] = useState<Answer | null>(null);
  const [failed, setFailed] = useState(false);
  const [hl, setHl] = useState<number | null>(null);
  const [follow, setFollow] = useState('');
  const [hist, setHist] = useLocalStorage<HistoryItem[]>('fs_hist2', []);
  useEffect(() => {
    if (!text) return;
    let live = true;
    setAns(null); setHl(null); setFailed(false);
    askQuestion({ text, institutionId: inst, period: per }).then((a) => { if (live) setAns(a); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [text, inst, per]);
  useEffect(() => {
    if (!text) return;
    const it: HistoryItem = { text, institutionId: inst, period: per, at: new Date().toISOString() };
    setHist([it, ...hist.filter((h) => !(h.text === text && h.institutionId === inst && h.period === per))].slice(0, 8));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, inst, per]);
  const go = (t: string, i = inst, p: string = per) => {
    if (!t.trim()) return;
    setFollow('');
    nav('/pesquisa?' + new URLSearchParams({ q: t.trim(), i, p }).toString());
  };
  const pick = (n: number) => {
    setHl(n);
    const card = document.getElementById(`ev${n}`);
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: 'center' });
  };
  if (!text) return <section className="empty"><h2>Nenhuma pergunta ainda</h2><p style={{ color: 'var(--mut)' }}>Volte à pesquisa para fazer uma pergunta.</p><Link className="newq" style={{ width: 'auto', display: 'inline-flex', padding: '7px 16px' }} to="/">Voltar à pesquisa</Link></section>;
  const c = ans?.context;
  return (
    <div className={`ws ${ctxCollapsed ? 'collapsed' : ''}`}>
      <aside className="ctx" aria-label="Contexto">
        <button className="newq" onClick={() => nav('/')}><Icon n="plus" />Nova pesquisa</button>
        <h3>Histórico</h3>
        <div className="hist">{hist.map((h) => <button key={h.at} onClick={() => go(h.text, h.institutionId, h.period)}>{h.text}</button>)}</div>
        <h3>Consulta atual</h3>
        <div className="kv"><span>Instituições</span><span>{c ? c.institutions.join(', ') : '—'}</span></div>
        <div className="kv"><span>Período</span><span className="num">{c?.period ?? '—'}</span></div>
        <div className="kv"><span>Tipo</span><span>{c?.mode ?? '—'}</span></div>
        <div className="kv"><span>Documentos</span><span>{ans ? `${ans.evidences.length} (simulados)` : '—'}</span></div>
      </aside>
      <section className="center">
        <h1 className="q">{text}</h1>
        <div className="filters workspace-filters">
          <label>Instituição<select value={inst} onChange={(event) => go(text, event.target.value)}>
            {!institutionOptions().some(({ id }) => id === inst) && <option value={inst}>Instituição indisponível</option>}
            {institutionOptions().map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select></label>
          <label>Período<select value={per} onChange={(event) => go(text, inst, event.target.value)}>
            {periodOptions().map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
          </select></label>
        </div>
        {ans && <span className={`mode ${ans.experimental ? 'exp' : ''}`}>{ans.context.mode}{ans.experimental ? ' · experimental' : ''}</span>}
        <span className="mode">Resposta simulada</span>
        {ans ? <AnswerView answer={ans} onRef={pick} /> : failed ? <p className="state" role="alert">Não foi possível carregar a resposta simulada.</p> : (
          <><div className="sk" style={{ width: '60%' }} /><div className="sk" /><div className="sk" style={{ width: '85%' }} /><p className="tag">Carregamento simulado localmente.</p></>
        )}
        {ans && ans.followUps.length > 0 && (<>
          <h3 style={{ font: '600 13px var(--sans)', color: 'var(--mut)', margin: '26px 0 0' }}>Perguntas complementares</h3>
          <div className="chips">{ans.followUps.map((f) => <button key={f} onClick={() => go(f)}>{f}</button>)}</div></>)}
        <div className="follow">
          <input aria-label="Continuar a conversa" placeholder="Continuar a conversa" value={follow} onChange={(e) => setFollow(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && go(follow)} />
          <button aria-label="Enviar" onClick={() => go(follow)}><Icon n="arrow" /></button>
        </div>
      </section>
      <EvidencePanel items={ans?.evidences ?? []} hl={hl} loading={!ans && !failed} onPick={setHl} />
    </div>
  );
}
