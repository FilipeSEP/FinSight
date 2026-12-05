import { INSTITUTIONS } from '../mocks/institutions';
export default function About() {
  const planned = INSTITUTIONS.filter((i) => i.availability !== 'demo').map((i) => i.name).join(', ');
  return (
    <section className="about">
      <h2>Sobre o projeto</h2>
      <p>FinSight AI é um projeto educacional de Ciência de Dados e Engenharia de IA aplicado ao mercado financeiro brasileiro. Esta é uma interface: consultas SQL, recuperação de documentos, RAG e LLMs serão desenvolvidos separadamente pelo autor.</p>
      <p><b>MVP:</b> Itaú Unibanco e Bradesco. <b>Expansões planejadas (sem dados):</b> {planned}.</p>
      <p>O projeto não oferece recomendação de investimento. Nenhum dado aqui é real e nenhum documento é oficial.</p>
      <p><b>Filipe Gabriel Viana</b>, estudante de Ciência da Computação.<br />
        <a href="https://github.com/FilipeSEP" target="_blank" rel="noopener noreferrer">GitHub</a> · <a href="https://filipesep.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Portfólio</a> · <a href="https://www.linkedin.com/in/filipe-viana-dev" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
    </section>
  );
}
