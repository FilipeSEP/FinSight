import type { PeriodId } from '../types';
/** Todos os valores abaixo são FICTÍCIOS e determinísticos. */
export const YEARS = [2020, 2021, 2022, 2023, 2024];
export type IndKey = 'lucro' | 'pl' | 'ativos';
export const PERIODS: { id: PeriodId; label: string; from: number }[] = [
  { id: '2020-2024', label: '2020–2024', from: 0 }, { id: '2022-2024', label: '2022–2024', from: 2 },
];
export const SERIES: Record<IndKey, Record<string, number[]>> = {
  lucro: { itau: [20.1, 22.4, 24.9, 25.7, 27.3], bradesco: [18.4, 20.2, 21.0, 21.9, 23.1] },
  pl: { itau: [150.2, 162.8, 171.5, 184.9, 198.4], bradesco: [140.6, 148.3, 153.9, 161.2, 170.7] },
  ativos: { itau: [2.1, 2.3, 2.5, 2.7, 2.9], bradesco: [1.9, 2.0, 2.2, 2.3, 2.4] },
};
export interface IndicatorMeta { label: string; unit: string; kind: 'fluxo' | 'estoque'; period: string; doc: string; locator: string; excerpt: string; source: string; method: string; note: string }
export const INDICATORS: Record<IndKey, IndicatorMeta> = {
  lucro: { label: 'Lucro líquido contábil', unit: 'R$ bi', kind: 'fluxo', period: 'Anual, acumulado no exercício', doc: 'Demonstração anual (simulada)', locator: 'Conta: lucro líquido do exercício', excerpt: 'Trecho ilustrativo (fictício): o lucro líquido do exercício consta na demonstração do resultado consolidada.', source: 'tabela demonstrativa fin_demo.lucro', method: 'Valor da conta de resultado do exercício; variação = ano atual ÷ ano anterior − 1', note: 'Indicador de fluxo: não deve ser somado a indicadores de estoque, como patrimônio líquido.' },
  pl: { label: 'Patrimônio líquido', unit: 'R$ bi', kind: 'estoque', period: 'Posição em 31/12', doc: 'Balanço anual (simulado)', locator: 'Conta: patrimônio líquido', excerpt: 'Trecho ilustrativo (fictício): o patrimônio líquido consolidado é apresentado no balanço patrimonial ao fim do exercício.', source: 'tabela demonstrativa fin_demo.pl', method: 'Leitura direta da conta; diferença entre bancos = primeiro − segundo', note: 'Indicador de estoque: cada valor é a posição no fechamento do ano, e não um acumulado.' },
  ativos: { label: 'Ativos totais', unit: 'R$ tri', kind: 'estoque', period: 'Posição em 31/12', doc: 'Balanço anual (simulado)', locator: 'Conta: ativo total', excerpt: 'Trecho ilustrativo (fictício): o total do ativo consolidado encerra o balanço patrimonial.', source: 'tabela demonstrativa fin_demo.ativos', method: 'Leitura direta da conta de ativo total', note: 'Indicador de estoque: cada valor é a posição no fechamento do ano, e não um acumulado.' },
};
export const SUGGESTIONS = [
  { text: 'Como evoluiu o lucro líquido do Itaú?', tag: 'Numérica', k: 'n' },
  { text: 'Compare o patrimônio líquido de Itaú e Bradesco.', tag: 'Numérica', k: 'n' },
  { text: 'Quais riscos são mencionados nos documentos do Bradesco?', tag: 'Documental', k: 'd' },
  { text: 'Como os ativos totais dos dois bancos evoluíram?', tag: 'Numérica', k: 'n' },
  { text: 'O que explica as diferenças entre lucro contábil e lucro gerencial?', tag: 'Híbrida · experimental', k: 'h' },
  { text: 'Quais informações estão disponíveis sobre os riscos operacionais dessas instituições?', tag: 'Documental', k: 'd' },
];
