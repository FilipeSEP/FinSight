import { Link } from 'react-router-dom';

const flows = [
  { title: 'Dados estruturados', steps: ['Demonstrações oficiais', 'Padronização de contas, períodos e unidades', 'Séries por instituição e indicador', 'Comparador e Explorador'] },
  { title: 'Dados documentais', steps: ['Documentos oficiais', 'Extração de trechos e metadados', 'Recuperação de trechos com referência', 'Assistente e Biblioteca documental'] },
];

export default function Architecture() {
  return (
    <section className="area">
      <h1>Arquitetura e metodologia</h1>
      <h2>Front-end disponível</h2>
      <p>As páginas React usam serviços locais que entregam séries fictícias, documentos de exemplo e respostas roteirizadas. Os contratos TypeScript descrevem a estrutura dessas entregas.</p>
      <ol className="flow" aria-label="Fluxo implementado"><li>Mocks locais</li><li>Serviços TypeScript</li><li>Interface React</li></ol>
      <h2>Fluxos planejados</h2>
      {flows.map(({ title, steps }) => <section key={title}>
        <h3>{title}</h3>
        <ol className="flow">{steps.map((step) => <li key={step}>{step}</li>)}</ol>
      </section>)}
      <h2>Metodologia de avaliação</h2>
      <p>Usar os mesmos casos e recortes para comparar respostas. Registrar a versão da instrução, o corpus, a resposta esperada e os trechos que a sustentam. Classificar aderência à pergunta, suporte das citações e abstinência diante de evidência insuficiente.</p>
      <h2>Limitações da demonstração</h2>
      <p>As séries cobrem dois bancos e cinco exercícios fictícios. Os documentos ilustram tipos e metadados. As contagens do laboratório descrevem exemplos roteirizados e não medem desempenho de modelos.</p>
      <Link className="area-link" to="/laboratorio">Ver casos de avaliação demonstrativos</Link>
    </section>
  );
}
