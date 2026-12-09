# 0002. GSAP + ScrollTrigger + SplitText e Lenis para movimento

- Status: aceita
- Data: 2026-12-09

## Contexto
O posicionamento é alto padrão. A página usa revelação por linha, seções que sobem por cima das anteriores, pin do hero e scroll suave.

## Decisão
GSAP 3.13 (com ScrollTrigger e SplitText, hoje gratuitos para uso comercial) e Lenis, versionados em `src/assets/vendor/` (sem CDN).

## Consequências
- Sem requisição a terceiros e sem quebra se uma CDN cair.
- Atualizar as libs é manual: trocar o arquivo e registrar no CHANGELOG.
- Com `prefers-reduced-motion` ou sem GSAP, a página funciona estática.
