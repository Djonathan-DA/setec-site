# 0001. Site estático, sem framework e sem build

- Status: aceita
- Data: 2026-12-09

## Contexto
É uma página institucional única, com conteúdo que muda pouco, mantida por um time de marketing pequeno. Os outros projetos da Setec (painel e app do eletroposto) também usam HTML, CSS e JS puros na Vercel.

## Decisão
HTML, CSS e JavaScript puros em `src/`, servidos direto pela Vercel, sem etapa de build.

## Consequências
- Carregamento rápido, sem dependências de runtime além das libs de animação.
- Qualquer pessoa edita o HTML sem instalar nada.
- Se o site crescer para várias páginas (landing pages por oferta), reavaliar um gerador estático (Astro ou 11ty) num novo ADR.
