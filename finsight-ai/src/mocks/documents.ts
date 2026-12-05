import { INDICATORS, YEARS } from './data';
import { INSTITUTIONS } from './institutions';
import type { DocumentMeta } from '../types';

export interface DemoDocument extends DocumentMeta {
  title: string;
  sections: { id: string; locator: string; excerpt: string }[];
}

const risks = { id: 'riscos', locator: 'Fatores de risco', excerpt: 'Trecho fictício que ilustra como uma seção pode organizar fatores de risco por categoria.' };
const hybrid = { id: 'hib', locator: 'Conciliação gerencial', excerpt: 'Trecho fictício que ilustra como uma nota pode descrever ajustes entre medidas contábeis e gerenciais.' };

export const demoDocuments: DemoDocument[] = INSTITUTIONS.filter(({ availability }) => availability === 'demo').flatMap(({ id, name }) =>
  YEARS.flatMap((year): DemoDocument[] => [
    {
      id: `${id}-dfp-${year}`, institutionId: id, type: 'DFP', title: `Demonstrações anuais de exemplo · ${name}`,
      referenceDate: `${year}-12-31`, publishedAt: `${year + 1}-03-15`, version: '1.0',
      sections: Object.entries(INDICATORS).map(([key, { locator, excerpt }]) => ({ id: key, locator, excerpt })),
    },
    {
      id: `${id}-fre-${year}`, institutionId: id, type: 'FRE', title: `Formulário de referência de exemplo · ${name}`,
      referenceDate: `${year}-12-31`, publishedAt: `${year + 1}-05-15`, version: '1.0', sections: [risks],
    },
    {
      id: `${id}-relatorio-${year}`, institutionId: id, type: 'Relatório', title: `Relatório anual de exemplo · ${name}`,
      referenceDate: `${year}-12-31`, publishedAt: `${year + 1}-03-20`, version: '1.0', sections: [hybrid],
    },
  ])
);
