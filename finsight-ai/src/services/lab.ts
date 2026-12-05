import { demoExperiments } from '../mocks/experiments';

export const experiments = demoExperiments;
export const experimentSystems = ['baseline', 'grounded'] as const;

export const demoMetrics = [
  {
    label: 'Casos com desfecho esperado',
    values: experimentSystems.map((system) => experiments.filter((example) => example[system].expected).length),
  },
  {
    label: 'Respostas com referência',
    values: experimentSystems.map((system) => experiments.filter((example) => example[system].cited).length),
  },
];
