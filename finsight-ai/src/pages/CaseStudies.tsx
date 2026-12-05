import { useState } from 'react';

const sections = [
  { id: 'linha-do-tempo', title: 'Linha do tempo', empty: 'Aguardando uma cronologia com datas e fontes verificadas.' },
  { id: 'indicadores', title: 'Indicadores', empty: 'Aguardando séries verificadas com período, unidade e escopo contábil.' },
  { id: 'documentos', title: 'Documentos', empty: 'Aguardando documentos verificáveis com data, origem e referência ao trecho.' },
  { id: 'perguntas', title: 'Perguntas investigativas', questions: [
    'Quais demonstrações podem ser verificadas e a que períodos se referem?',
    'Quais indicadores seriam comparáveis ao longo do tempo e com outras instituições?',
    'Quais informações estavam disponíveis em cada data e quais lacunas permanecem?',
  ] },
];

export default function CaseStudies() {
  const [view, setView] = useState(sections[0].id);
  const section = sections.find(({ id }) => id === view) ?? sections[0];
  return (
    <section className="area">
      <h1>Estudos de caso</h1>
      <h2>Banco Master</h2>
      <p className="lede">Estrutura reservada para investigação histórica, aguardando fontes verificadas.</p>
      <div className="filters">
        <label>Área da investigação<select value={view} onChange={(event) => setView(event.target.value)}>
          {sections.map(({ id, title }) => <option value={id} key={id}>{title}</option>)}
        </select></label>
      </div>
      <article className="area-panel">
        <h3>{section.title}</h3>
        {section.questions ? <ul>{section.questions.map((question) => <li key={question}>{question}</li>)}</ul> : <p>{section.empty}</p>}
      </article>
    </section>
  );
}
