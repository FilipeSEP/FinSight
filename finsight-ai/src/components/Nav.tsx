import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUi } from '../hooks/ui';
import { Icon } from './Icon';
const AREAS: [string, string][] = [['Pesquisa', '/'], ['Comparador', '/comparador'], ['Documentos', '/documentos'], ['Explorador financeiro', '/explorador'], ['Laboratório de IA', '/laboratorio'], ['Estudos de caso', '/estudos-de-caso'], ['Arquitetura', '/arquitetura']];
export function Nav() {
  const { theme, toggleTheme, toast, toggleCtx, ctxCollapsed } = useUi();
  const { pathname, search } = useLocation();
  const go = useNavigate();
  const inWs = pathname === '/pesquisa' && Boolean(new URLSearchParams(search).get('q')?.trim());
  return (
    <nav aria-label="Principal">
      <div className="logo">FinSight<i> AI</i></div>
      <div className="tabs">
        {AREAS.map(([l, to]) => (
          <Link key={to} to={to} className="tab" aria-current={(to === '/' ? ['/', '/pesquisa'] : [to]).includes(pathname) ? 'page' : undefined}>{l}</Link>
        ))}
      </div>
      <div className="tools">
        <button aria-label="Histórico" aria-expanded={inWs ? !ctxCollapsed : undefined} onClick={() => { if (inWs) toggleCtx(); else { go('/'); window.requestAnimationFrame(() => { const history = document.getElementById('historico'); if (history) history.focus(); else toast('Ainda não há pesquisas recentes.'); }); } }}><Icon n="clock" />Histórico</button>
        <Link to="/sobre" aria-label="Sobre"><Icon n="info" />Sobre</Link>
        <a aria-label="Portfólio" href="https://filipesep.github.io/portfolio/" target="_blank" rel="noopener noreferrer"><Icon n="ext" />Portfólio</a>
        <button onClick={toggleTheme} aria-label="Alternar tema" aria-pressed={theme === 'dark'}><Icon n={theme === 'dark' ? 'sun' : 'moon'} />Tema</button>
      </div>
    </nav>
  );
}
