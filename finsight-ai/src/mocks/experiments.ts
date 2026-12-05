export const demoExperiments = [
  {
    id: 'referencia', title: 'Citação verificável', version: '1.0',
    question: 'Onde localizar o lucro líquido na demonstração anual de exemplo?',
    baseline: { text: 'O valor está em uma nota de conciliação gerencial.', outcome: 'Falha de fundamentação', expected: false, cited: false },
    grounded: { text: 'O lucro líquido do exercício aparece na demonstração do resultado consolidada.', outcome: 'Resposta com referência', expected: true, cited: true },
    note: 'O trecho de exemplo sustenta a localização da conta e não informa um valor.',
    source: '/documentos?doc=itau-dfp-2024&trecho=lucro',
  },
  {
    id: 'abstinencia', title: 'Abstinência por falta de fonte', version: '1.0',
    question: 'Qual valor de lucro está explicitamente publicado no trecho de exemplo?',
    baseline: { text: 'O trecho informa o valor do lucro do exercício.', outcome: 'Falha por afirmação sem suporte', expected: false, cited: false },
    grounded: { text: 'O trecho descreve a localização da conta. Não há valor disponível para responder.', outcome: 'Abstinência esperada', expected: true, cited: false },
    note: 'A evidência disponível não contém um número verificável.',
    source: '/documentos?doc=itau-dfp-2024&trecho=lucro',
  },
  {
    id: 'contexto-parcial', title: 'Falha com contexto parcial', version: '1.0',
    question: 'O trecho de exemplo confirma o valor dos ajustes gerenciais?',
    baseline: { text: 'Não tenho informações suficientes para confirmar o valor.', outcome: 'Abstinência esperada', expected: true, cited: false },
    grounded: { text: 'A nota de conciliação confirma o valor dos ajustes.', outcome: 'Falha apesar da referência', expected: false, cited: true },
    note: 'A referência descreve o propósito da nota, mas não sustenta a afirmação sobre o valor.',
    source: '/documentos?doc=itau-relatorio-2024&trecho=hib',
  },
];
