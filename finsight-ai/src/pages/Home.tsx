import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dropdown } from '../components/Dropdown';
import { Icon } from '../components/Icon';
import { useUi } from '../hooks/ui';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { SUGGESTIONS } from '../mocks/data';
import { institutionOptions, periodOptions } from '../services/api';
import type { HistoryItem, PeriodId } from '../types';
export default function Home() {
  const nav = useNavigate(), { toast } = useUi();
  const [text, setText] = useState('');
  const [inst, setInst] = useState('itau-bradesco');
  const [per, setPer] = useState<PeriodId>('2020-2024');
  const [hist] = useLocalStorage<HistoryItem[]>('fs_hist2', []);
  const go = (t: string, i = inst, p: string = per) => {
    const q = t.trim();
    if (!q) return toast('Escreva uma pergunta para pesquisar.');
    nav('/pesquisa?' + new URLSearchParams({ q, i, p }).toString());
  };
  return (
    <section className="home">
      <span className="badge"><i />Pesquisa financeira com fontes rastreáveis · prévia demonstrativa</span>
      <h1>Inteligência financeira começa com as perguntas certas.</h1>
      <p className="lede">Pergunte sobre Itaú Unibanco e Bradesco e veja cada resposta ao lado das evidências que a sustentam. Nesta prévia, as respostas são escritas à mão para demonstrar a interface.</p>
      <div className="ask">
        <div className="askrow"><Icon n="search" />
          <textarea aria-label="Sua pergunta" placeholder="Pergunte sobre lucro, patrimônio, ativos ou riscos…" value={text} onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(text); } }} />
        </div>
        <div className="askbar">
          <Dropdown icon="bank" label="Instituição" value={inst} options={institutionOptions()} onChange={setInst} />
          <Dropdown icon="cal" label="Período" value={per} options={periodOptions()} onChange={(v) => setPer(v as PeriodId)} />
          <button className="go" onClick={() => go(text)}>Pesquisar<kbd>↵</kbd></button>
        </div>
      </div>
      <ul className="sug">
        {SUGGESTIONS.map((s) => (
          <li key={s.text}><button onClick={() => go(s.text)}><Icon n="search" /><span>{s.text}</span><small className={`k-${s.k}`}>{s.tag}</small></button></li>
        ))}
      </ul>
      {hist.length > 0 && (
        <div className="srcs" id="historico" tabIndex={-1}><b>Pesquisas recentes:</b>{' '}
          {hist.slice(0, 3).map((h) => <button key={h.at} className="rc" onClick={() => go(h.text, h.institutionId, h.period)}>{h.text}</button>)}
        </div>
      )}
      <p className="srcs"><b>Fontes planejadas:</b> DFP, ITR, FRE, relatórios e comunicados de resultados. Nesta prévia: apenas exemplos fictícios. Itaú e Bradesco são as instituições do MVP; as demais são expansões planejadas.</p>
    </section>
  );
}
