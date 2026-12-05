import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="empty">
      <h1>Página não encontrada</h1>
      <p>O endereço não corresponde a uma área do FinSight AI.</p>
      <Link className="area-link" to="/">Voltar à pesquisa</Link>
    </section>
  );
}
