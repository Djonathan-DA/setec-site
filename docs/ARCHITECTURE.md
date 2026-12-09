# Arquitetura

## Visão geral
Página única estática, servida como arquivos (sem build, sem servidor de aplicação). Todo o conteúdo está em `src/index.html`; `src/styles.css` traz tokens e componentes; `src/app.js` cuida do comportamento.

```
navegador ──► Vercel (CDN, cabeçalhos de segurança)
                 └── src/ (HTML, CSS, JS, assets)
formulário ──► wa.me/556121054222?text=... (WhatsApp, fora do site)
```

Nenhum dado pessoal é enviado ao site ou guardado: o formulário só monta uma mensagem e abre o WhatsApp.

## Seções da página (ordem do HTML)
1. Abertura (loader com símbolo e contador 0 a 100, cortina)
2. Hero "Protege / de noite. / Energiza / de dia." com cápsulas de mídia (vídeo da central e foto da usina), relógio de Brasília e ciclo noite/dia a cada 6 s
3. Manifesto (palavras acendem no scroll)
4. "Duas frentes. A mesma exigência." Segurança e Energia (cartões empilhados)
5. "Feito para quem não pode parar." Residências de alto padrão, condomínios, empresas e indústrias, setor público
6. "Quem confia na Setec." Usina do STF e mais de 10 usinas do SEST SENAT
7. "Como trabalhamos." Diagnóstico, projeto, implantação, operação
8. Perguntas frequentes
9. Formulário "Agende seu diagnóstico privado"
10. "Venha conhecer a sede" e rodapé com os contatos dos dois segmentos

## `app.js`
IIFE sem globais próprias. Blocos:
- **Relógio e ciclo noite/dia:** `Intl.DateTimeFormat` em `America/Sao_Paulo`; troca `is-day` a cada 6 s (desligado com movimento reduzido).
- **Canvas do hero (`#field`):** radar com pontos à noite, raios de sol de dia; DPR limitado a 1,5; pausa fora da tela.
- **Animações:** GSAP + ScrollTrigger + SplitText e Lenis. Se `gsap` não carregar, a página funciona sem animação (`hasGSAP`).
- **Formulário:** valida, monta o texto e abre `https://wa.me/<WA>?text=...`.

## Acessibilidade e desempenho
- `prefers-reduced-motion`: classe `rm` no `<html>` desliga animações e o ciclo automático.
- Imagens em WebP com `width`/`height`; vídeo do hero com `poster`.
- Fontes WOFF2 com `preload` dos pesos usados acima da dobra.

## Assets
Os assets usados pela página estão em `src/assets/`. Arquivos que estão na pasta mas não são referenciados hoje (alarme, cerca, monitoramento, portaria, rastreamento, showroom, logo-energia, logo-off) estão listados no [checklist de lançamento](LAUNCH-CHECKLIST.md) para remoção ou uso.

Fora do repositório (ficam só no Mac do marketing): `_orig/` (originais pesados, 25 MB) e `_review/` (folhas de revisão e TTFs de teste).
