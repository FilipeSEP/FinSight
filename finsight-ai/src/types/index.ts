/** Contratos do FinSight AI. O backend futuro (ex.: FastAPI) deve devolver estes formatos. */
export type PeriodId = '2020-2024' | '2022-2024';
/** demo = dados fictícios na demonstração; planned = expansão planejada, sem dados; case-study = estudo de caso futuro. */
export type Availability = 'demo' | 'planned' | 'case-study';
export interface Institution { id: string; name: string; availability: Availability; note?: string }

/** POST /api/ask */
export interface AskRequest { text: string; institutionId: string; period: PeriodId }
export type QueryMode = 'numeric' | 'documental' | 'hybrid' | 'none';
export type AnswerStatus = 'ok' | 'no-evidence' | 'unavailable' | 'out-of-scope' | 'incompatible' | 'planned-case-study';
/** Texto simples ou marcador de referência para Evidence.id (nunca HTML). */
export type Segment = string | { ref: number };
export type Block =
  | { kind: 'heading'; text: string }
  | { kind: 'paragraph'; segments: Segment[] }
  | { kind: 'chart'; unit: string; years: number[]; series: { name: string; values: number[] }[] }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'method'; items: [label: string, value: string][] };
export interface Evidence {
  id: number; title: string; institution: string; docType: string;
  period: string; locator: string; excerpt: string; synthetic: boolean;
  documentId?: string; sectionId?: string;
}
export interface AnswerContext { institutions: string[]; period: string; mode: string }
export interface Answer {
  status: AnswerStatus; mode: QueryMode; experimental?: boolean;
  question: string; title?: string; notice?: string;
  blocks: Block[]; evidences: Evidence[]; followUps: string[]; context: AnswerContext;
}
export interface HistoryItem { text: string; institutionId: string; period: PeriodId; at: string }

/* Reservados para as próximas etapas */
export interface TimeSeriesPoint { date: string; value: number }
export interface IndicatorSeries { indicator: string; institutionId: string; unit: string; scope: 'consolidado' | 'individual'; basis: 'acumulado' | 'trimestral' | 'posicao'; points: TimeSeriesPoint[] }
export interface DocumentMeta { id: string; institutionId: string; type: 'DFP' | 'ITR' | 'FRE' | 'Relatório' | 'Comunicado'; referenceDate: string; publishedAt: string; version: string }
export interface EvalMetric { name: string; value: number | null; simulated: boolean }
export interface ExperimentResult { id: string; system: 'A-sem-RAG' | 'B-com-RAG'; model: string; promptVersion: string; corpus: string; date: string; metrics: EvalMetric[] }
export interface ApiError { code: 'no-evidence' | 'out-of-scope' | 'incompatible' | 'no-data' | 'conflict' | 'backend-unreachable'; message: string }
