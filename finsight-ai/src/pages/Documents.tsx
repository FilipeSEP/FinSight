import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { documentTypes, documentYears, getDocument, listDocuments } from '../services/documents';
import { financialInstitutions } from '../services/financial';

const formatDate = (value: string) => value.split('-').reverse().join('/');

export default function Documents() {
  const [params] = useSearchParams();
  const [query, setQuery] = useState('');
  const [institution, setInstitution] = useState('');
  const [year, setYear] = useState('');
  const [type, setType] = useState('');
  const [order, setOrder] = useState('recent');
  const id = params.get('doc');
  useEffect(() => { window.scrollTo(0, 0); }, [id]);
  const document = id ? getDocument(id) : undefined;
  const section = params.get('trecho');
  const results = listDocuments(query, institution, year, type, order === 'oldest');
  return (
    <section className="area">
      <h1>Biblioteca documental</h1>
      <p className="lede">Catálogo de documentos fictícios. Datas e trechos são demonstrativos.</p>
      {id ? (
        <>
          <Link className="area-link" to="/documentos">Voltar ao catálogo</Link>
          {document ? <article className="area-panel">
            <h2>{document.title}</h2>
            <dl className="document-meta">
              <div><dt>Tipo</dt><dd>{document.type}</dd></div>
              <div><dt>Data de referência</dt><dd>{formatDate(document.referenceDate)}</dd></div>
              <div><dt>Publicação fictícia</dt><dd>{formatDate(document.publishedAt)}</dd></div>
              <div><dt>Versão</dt><dd>{document.version}</dd></div>
            </dl>
            {document.sections.map((item) => <blockquote key={item.id} className={`meta ${section === item.id ? 'selected-excerpt' : ''}`}>
              <strong>{item.locator}</strong><p>{item.excerpt}</p>
            </blockquote>)}
          </article> : <p className="state">Documento não encontrado no catálogo.</p>}
        </>
      ) : (
        <>
          <div className="filters">
            <label>Pesquisar documentos<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
            <label>Instituição<select value={institution} onChange={(event) => setInstitution(event.target.value)}>
              <option value="">Todas</option>{financialInstitutions.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select></label>
            <label>Ano de referência<select value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="">Todos</option>{documentYears.map((value) => <option key={value}>{value}</option>)}
            </select></label>
            <label>Tipo<select value={type} onChange={(event) => setType(event.target.value)}>
              <option value="">Todos</option>{documentTypes.map((value) => <option key={value}>{value}</option>)}
            </select></label>
            <label>Ordenar por<select value={order} onChange={(event) => setOrder(event.target.value)}>
              <option value="recent">Mais recentes</option><option value="oldest">Mais antigos</option>
            </select></label>
          </div>
          <p role="status">{results.length ? `${results.length} documentos` : 'Nenhum documento corresponde aos filtros.'}</p>
          <ul className="area-list">{results.map((doc) => <li key={doc.id}>
            <Link className="area-link" to={`/documentos?doc=${doc.id}`}>{doc.title}</Link>
            <span>{doc.type} · {formatDate(doc.referenceDate)}</span>
          </li>)}</ul>
        </>
      )}
    </section>
  );
}
