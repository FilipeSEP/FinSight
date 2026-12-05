import { useState } from 'react';
import { Link } from 'react-router-dom';
import { demoMetrics, experiments, experimentSystems } from '../services/lab';

const labels = { baseline: 'Sem RAG', grounded: 'Com RAG' };

export default function Lab() {
  const [selectedId, select] = useState(experiments[0].id);
  const selected = experiments.find(({ id }) => id === selectedId) ?? experiments[0];
  return (
    <section className="area">
      <h1>Laboratório de IA</h1>
      <p className="lede">Resultados simulados. Respostas e desfechos foram escritos para demonstrar a interface. Nenhum modelo ou componente de recuperação foi executado.</p>
      <label className="area-field">Histórico demonstrativo
        <select value={selectedId} onChange={(event) => select(event.target.value)}>
          {experiments.map(({ id, title, version }) => <option key={id} value={id}>{title} · versão {version}</option>)}
        </select>
      </label>
      <h2>{selected.question}</h2>
      <div className="area-grid">
        {experimentSystems.map((system) => <article key={system} className="area-panel">
          <h3>{labels[system]}</h3>
          <p>{selected[system].text}</p>
          <p className="tag">{selected[system].outcome}</p>
          {selected[system].cited && <Link className="area-link" to={selected.source}>Ver referência apresentada</Link>}
        </article>)}
      </div>
      <p className="meta">{selected.note}</p>
      <h2>Métricas demonstrativas</h2>
      <p>Contagens derivadas da classificação manual dos {experiments.length} exemplos roteirizados.</p>
      <div className="area-grid">
        {demoMetrics.map(({ label, values }) => <section className="area-panel" key={label}>
          <h3>{label}</h3>
          {experimentSystems.map((system, index) => <label className="metric" key={system}>
            <span>{labels[system]} · {values[index]} de {experiments.length}</span>
            <meter min={0} max={experiments.length} value={values[index]}>{values[index]}</meter>
          </label>)}
        </section>)}
      </div>
      <p className="meta">Precisão de recuperação e latência não foram medidas.</p>
    </section>
  );
}
