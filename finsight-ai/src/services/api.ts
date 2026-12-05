/**
 * Camada de serviços. Hoje responde com mocks locais; ao integrar o backend,
 * troque o corpo de askQuestion por: fetch(`${API}/api/ask`, {method:'POST', body: JSON.stringify(req)}).
 */
import type { Answer, AnswerStatus, AskRequest, Block, Evidence, PeriodId } from '../types';
import { PERIODS, SUGGESTIONS, YEARS, type IndKey } from '../mocks/data';
import { ALIASES, INSTITUTIONS, SELECTIONS, expandSelection, nameOf } from '../mocks/institutions';
import { getFinancialSeries } from './financial';
import { getDocument } from './documents';
import { fmt, pct } from '../utils/format';

const MODE = { numeric: 'Consulta numérica', documental: 'Pesquisa documental', hybrid: 'Consulta híbrida', none: 'Sem evidências' } as const;
type Intent = IndKey | 'riscos' | 'hib';

export function detectIntent(l: string): Intent | null {
  if (/gerencial/.test(l)) return 'hib';
  if (/risco/.test(l)) return 'riscos';
  if (/ativo/.test(l)) return 'ativos';
  if (/patrim/.test(l)) return 'pl';
  if (/lucro/.test(l)) return 'lucro';
  return null;
}
const mentioned = (l: string) => Object.keys(ALIASES).filter((id) => ALIASES[id].test(l));
const join = (a: string[]) => a.join(' e ');

function build(req: AskRequest): Answer {
  const text = req.text.trim(), l = text.toLowerCase();
  const period = PERIODS.find((p) => p.id === req.period) ?? PERIODS[0];
  const sel = expandSelection(req.institutionId), men = mentioned(l);
  const ctx = (ids: string[], mode: keyof typeof MODE) => ({ institutions: ids.map(nameOf), period: period.label, mode: MODE[mode] });
  const state = (status: AnswerStatus, title: string, notice: string, ids = sel): Answer => ({
    status, mode: 'none', question: text, title, notice, blocks: [], evidences: [],
    followUps: SUGGESTIONS.slice(0, 3).map((s) => s.text), context: ctx(ids, 'none'),
  });

  if (sel.includes('master') || men.includes('master'))
    return state('planned-case-study', 'Banco Master · estudo de caso', 'Nenhuma análise, indicador ou documento sobre o Banco Master foi incluído nesta versão. A estrutura de investigação já pode ser consultada.', ['master']);
  const isDemo = (id: string) => INSTITUTIONS.find((i) => i.id === id)?.availability === 'demo';
  const planned = [...new Set([...men.filter((id) => !isDemo(id)), ...sel.filter((id) => !isDemo(id))])];
  if (planned.length)
    return state('unavailable', `Ainda não há dados para ${join(planned.map(nameOf))} nesta demonstração.`, 'Disponíveis na demonstração: Itaú Unibanco e Bradesco. As demais instituições são expansões planejadas, sem dados.');
  if (/(comprar|vender|recomend|previs|cota[çc]|a[cç][aã]o de)/.test(l))
    return state('out-of-scope', 'Pergunta fora do escopo do FinSight AI.', 'A plataforma pesquisa informações de demonstrações e documentos. Não oferece recomendação de investimento nem previsão de mercado.');
  const intent = detectIntent(l);
  if (!intent)
    return state('no-evidence', 'Não encontrei evidências suficientes nos documentos disponíveis para responder a essa pergunta com segurança.', 'Isso é um comportamento esperado: sem fonte, não há resposta. Tente um indicador (lucro líquido, ativos totais, patrimônio líquido) ou um tema de risco.');
  const missing = men.filter((id) => !sel.includes(id));
  if (missing.length)
    return state('incompatible', `A pergunta menciona ${join(missing.map(nameOf))}, mas o filtro de instituição está em ${join(sel.map(nameOf))}.`, 'Ajuste o filtro ou reformule a pergunta.');
  const inst = men.length ? men : sel;
  if (/compare|dois bancos|ambos/.test(l) && inst.length < 2)
    return state('incompatible', 'Esta comparação requer duas instituições, mas o filtro atual seleciona apenas uma.', 'Selecione "Itaú e Bradesco" no filtro de instituição.', inst);

  const years = YEARS.slice(period.from), last = years[years.length - 1];
  const dates = [...l.matchAll(/\b(?:19|20)\d{2}\b/g)].map(([year]) => Number(year));
  if (dates.length && !(dates.length === 2 && dates[0] === years[0] && dates[1] === last))
    return state('incompatible', 'O período da pergunta difere do recorte selecionado.', 'Selecione o recorte anual correspondente ou reformule a pergunta.');
  const refs = (n: number) => Array.from({ length: n }, (_, i) => [{ ref: i + 1 }, ' '] as const).flat();
  const follow = (t: string) => SUGGESTIONS.filter((s) => s.text !== t).slice(0, 2).map((s) => s.text);
  let blocks: Block[], evidences: Evidence[], mode: 'numeric' | 'documental' | 'hybrid';
  const ev = (i: number, id: string, type: string, sectionId: string): Evidence => {
    const documentId = `${id}-${type}-${last}`;
    const doc = getDocument(documentId)!;
    const section = doc.sections.find(({ id: key }) => key === sectionId)!;
    return {
      id: i + 1, title: doc.title, institution: nameOf(id), docType: doc.type, period: String(last),
      locator: section.locator, excerpt: section.excerpt, synthetic: true, documentId, sectionId,
    };
  };

  if (intent === 'riscos') {
    mode = 'documental';
    blocks = [{ kind: 'heading', text: 'Resposta documental simulada' },
      { kind: 'paragraph', segments: ['As referências mostram como uma seção fictícia poderia organizar fatores de risco. ', ...refs(inst.length)] }];
    evidences = inst.map((id, i) => ev(i, id, 'fre', 'riscos'));
  } else if (intent === 'hib') {
    mode = 'hybrid';
    const { series } = getFinancialSeries('lucro', period.id, inst);
    blocks = [{ kind: 'heading', text: 'Lucro contábil e lucro gerencial' },
      { kind: 'paragraph', segments: ['Funcionalidade experimental: combinaria um valor estruturado com explicações documentais. Valores e textos aqui são fictícios. ', ...refs(inst.length)] },
      { kind: 'table', head: ['Instituição', `Lucro contábil ${last} (R$ bi, fict.)`], rows: series.map(({ name, values }) => [name, fmt(values[values.length - 1])]) },
      { kind: 'paragraph', segments: ['Contábil e gerencial seguem critérios distintos e não devem ser comparados como se fossem a mesma medida.'] }];
    evidences = inst.map((id, i) => ev(i, id, 'relatorio', 'hib'));
  } else {
    mode = 'numeric';
    const { meta: ind, series } = getFinancialSeries(intent, period.id, inst);
    const table: Block = series.length === 1
      ? { kind: 'table', head: ['Ano', `${ind.label} (${ind.unit})`, 'Variação anual'], rows: years.map((y, i) => [String(y), fmt(series[0].values[i]), i ? pct(series[0].values[i] / series[0].values[i - 1] - 1) : '—']) }
      : { kind: 'table', head: ['Ano', ...inst.map(nameOf).map((n) => `${n} (${ind.unit})`), 'Diferença'], rows: years.map((y, i) => [String(y), ...series.map((s) => fmt(s.values[i])), fmt(series[0].values[i] - series[1].values[i])]) };
    blocks = [{ kind: 'heading', text: `${ind.label}, ${years[0]}–${last}` },
      { kind: 'paragraph', segments: [`${ind.note} Valores fictícios, de ${years[0]} a ${last}. `, ...refs(inst.length)] },
      { kind: 'chart', unit: ind.unit, years, series }, table,
      { kind: 'method', items: [['Unidade', ind.unit], ['Período', ind.period], ['Escopo', 'Consolidado'], ['Fonte estruturada', ind.source], ['Método', ind.method]] }];
    evidences = inst.map((id, i) => ev(i, id, 'dfp', intent));
  }
  return { status: 'ok', mode, experimental: mode === 'hybrid', question: text, blocks, evidences, followUps: follow(text), context: ctx(inst, mode) };
}

export async function askQuestion(req: AskRequest): Promise<Answer> {
  const answer = build(req);
  await new Promise((resolve) => setTimeout(resolve, 350));
  return answer;
}
export const isPeriodId = (value: string | null): value is PeriodId => PERIODS.some(({ id }) => id === value);
export const institutionOptions = () => SELECTIONS;
export const periodOptions = () => PERIODS.map((p) => ({ id: p.id as string, label: p.label }));
export type { PeriodId };
