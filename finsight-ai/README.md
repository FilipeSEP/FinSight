# FinSight AI

Interface educacional de pesquisa financeira. O projeto funciona como um front-end estático em React, TypeScript e Vite. As séries, os documentos e as respostas são fictícios e ficam em mocks locais. O laboratório apresenta casos roteirizados. A estrutura do caso Banco Master aguarda fontes verificadas.

## Executar localmente

A partir da raiz do repositório:

```sh
cd finsight-ai
npm ci
npm run dev
npm run typecheck
npm run build
npm run preview
```

No PowerShell com execução de scripts restrita, use `npm.cmd` no lugar de `npm`.

## Áreas

| Área | Funcionalidades |
|---|---|
| Pesquisa | Consultas simuladas numéricas, documentais e híbridas. Filtros por instituição e período, histórico local, citações e links para trechos. |
| Comparador | Séries consolidadas de Itaú Unibanco e Bradesco, com gráficos, diferenças e metadados por indicador. |
| Explorador | Série histórica por indicador, inspeção anual, metodologia e exportação do recorte em CSV. O arquivo usa separador ponto e vírgula e decimal brasileiro. |
| Biblioteca | Documentos fictícios com pesquisa, filtros, ordenação e links diretos para documentos e trechos. |
| Laboratório | Comparação roteirizada com e sem RAG, casos de falha e abstinência e contagens dos desfechos simulados. |
| Estudos de caso | Estrutura de investigação para o Banco Master, com perguntas abertas e áreas reservadas para cronologia, dados e documentos. |
| Arquitetura | Fluxo local implementado, fluxos de dados futuros e metodologia de avaliação. |

Lucro líquido contábil é acumulado no exercício. Patrimônio líquido e ativos totais representam posições de fechamento em 31 de dezembro. Os gráficos e a exportação usam as mesmas séries anuais fictícias, em R$ bilhões ou trilhões conforme o indicador.

## Organização

- `src/pages` e `src/components` contêm as telas e componentes reutilizáveis.
- `src/services` expõe as consultas locais para assistente, séries, documentos e laboratório.
- `src/mocks` guarda as séries determinísticas, documentos e cenários roteirizados.
- `src/types` contém os contratos TypeScript. `src/hooks` controla o tema e o histórico local.
- `src/styles` reúne os estilos e as variáveis dos temas claro e escuro.

## GitHub Pages

O workflow manual está em `.github/workflows/deploy.yml`, na raiz Git. Ele instala com o lockfile, verifica os tipos e envia `finsight-ai/dist` ao Pages. Quando houver autorização para publicar, configure **GitHub Actions** como fonte em **Settings → Pages** e execute **Deploy GitHub Pages** na aba **Actions**.

O `HashRouter` permite abrir ou recarregar rotas como `#/documentos` no subdiretório do repositório. O Vite gera caminhos relativos para JavaScript e CSS.
