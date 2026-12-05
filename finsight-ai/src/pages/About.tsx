import { Link } from 'react-router-dom';

export default function About() {
  return (
    <section className="area">
      <h1>Sobre o FinSight AI</h1>
      <p className="lede">
        O FinSight AI é um projeto educacional que explora como a ciência de dados e a IA podem ajudar
        a investigar perguntas sobre bancos brasileiros, da comparação de indicadores à consulta dos
        trechos de documentos que sustentam uma resposta.
      </p>

      <section className="area-panel">
        <h2>O que você pode explorar</h2>
        <p>
          A demonstração usa indicadores e documentos fictícios de Itaú Unibanco e Bradesco. O conteúdo serve
          para experimentar os fluxos de pesquisa e comparação e não constitui recomendação de investimento.
        </p>
        <ul>
          <li><Link className="area-link" to="/pesquisa">Pesquisar</Link> e conferir as fontes simuladas das respostas.</li>
          <li><Link className="area-link" to="/comparador">Comparar indicadores</Link> por instituição e período.</li>
          <li><Link className="area-link" to="/documentos">Consultar os documentos</Link> usados na demonstração.</li>
        </ul>
      </section>

      <section className="area-panel">
        <h2>Em desenvolvimento</h2>
        <p>
          A versão atual simula a pesquisa. A integração com consultas SQL, recuperação de documentos
          e modelos de linguagem está planejada. A página de{' '}
          <Link className="area-link" to="/arquitetura">Arquitetura</Link> mostra como essas partes se encaixam.
        </p>
      </section>

      <section className="area-panel">
        <h2>Autoria</h2>
        <p>O projeto é desenvolvido por <strong>Filipe Viana</strong>, estudante de Ciência da Computação.</p>
        <p>
          <a className="area-link" href="https://github.com/FilipeSEP" target="_blank" rel="noopener noreferrer">GitHub</a>
          {' · '}
          <a className="area-link" href="https://filipesep.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Portfólio</a>
          {' · '}
          <a className="area-link" href="https://www.linkedin.com/in/filipe-viana-dev" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </p>
      </section>
    </section>
  );
}
