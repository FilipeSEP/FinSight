import { demoDocuments } from '../mocks/documents';
import { nameOf } from '../mocks/institutions';

const normalize = (value: string) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
export const documentYears = [...new Set(demoDocuments.map(({ referenceDate }) => referenceDate.slice(0, 4)))].reverse();
export const documentTypes = [...new Set(demoDocuments.map(({ type }) => type))];
export const getDocument = (id: string) => demoDocuments.find((doc) => doc.id === id);

export function listDocuments(query: string, institution: string, year: string, type: string, oldestFirst: boolean) {
  const search = normalize(query.trim());
  return demoDocuments.filter((doc) =>
    (!institution || doc.institutionId === institution) &&
    (!year || doc.referenceDate.startsWith(year)) &&
    (!type || doc.type === type) &&
    normalize([doc.title, nameOf(doc.institutionId), doc.type, ...doc.sections.flatMap(({ locator, excerpt }) => [locator, excerpt])].join(' ')).includes(search)
  ).sort((a, b) => (oldestFirst ? 1 : -1) * a.referenceDate.localeCompare(b.referenceDate) || a.title.localeCompare(b.title, 'pt-BR'));
}
