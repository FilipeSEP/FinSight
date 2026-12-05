import type { Institution } from '../types';
const P = (id: string, name: string): Institution => ({ id, name, availability: 'planned', note: 'expansão planejada' });
/** Catálogo escalável. Somente 'demo' possui dados (fictícios) na demonstração. */
export const INSTITUTIONS: Institution[] = [
  { id: 'itau', name: 'Itaú Unibanco', availability: 'demo' },
  { id: 'bradesco', name: 'Bradesco', availability: 'demo' },
  P('santander', 'Santander'), P('bb', 'Banco do Brasil'), P('caixa', 'Caixa Econômica Federal'),
  P('nubank', 'Nubank'), P('inter', 'Inter'), P('btg', 'BTG Pactual'), P('c6', 'C6 Bank'), P('xp', 'XP'),
  P('safra', 'Safra'), P('pan', 'Banco PAN'), P('bmg', 'BMG'), P('sicredi', 'Sicredi'), P('sicoob', 'Sicoob'),
  { id: 'master', name: 'Banco Master', availability: 'case-study', note: 'estrutura de estudo de caso' },
];
export const ALIASES: Record<string, RegExp> = {
  itau: /ita[uú]/, bradesco: /bradesco/, santander: /santander/, bb: /banco do brasil/, caixa: /caixa econ/,
  nubank: /nubank/, inter: /\binter\b/, btg: /\bbtg\b/, c6: /\bc6\b/, xp: /\bxp\b/, safra: /\bsafra\b/,
  pan: /\bpan\b/, bmg: /\bbmg\b/, sicredi: /sicredi/, sicoob: /sicoob/, master: /master/,
};
export const nameOf = (id: string) => INSTITUTIONS.find((i) => i.id === id)?.name ?? id;
export const expandSelection = (id: string) => (id === 'itau-bradesco' ? ['itau', 'bradesco'] : [id]);
export const SELECTIONS = [
  { id: 'itau-bradesco', label: 'Itaú e Bradesco' },
  ...INSTITUTIONS.map((i) => ({ id: i.id, label: i.name, note: i.note })),
];
