# 0003. Fontes do Fontshare servidas pelo próprio site

- Status: aceita
- Data: 2026-12-09

## Contexto
Clash Display e General Sans (Indian Type Foundry, via Fontshare) dão o tom editorial. Carregar de servidor externo adiciona latência e expõe o visitante a terceiros.

## Decisão
WOFF2 em `src/assets/fonts/`, com `preload` dos pesos usados acima da dobra e fallbacks de sistema.

## Consequências
- Licença: ITF Free Font License (uso comercial gratuito). Os arquivos de fonte não estão sob a MIT deste repositório e não devem ser redistribuídos fora do site (ver NOTICE.md).
- A identidade oficial da Setec usa Source Sans 3. Avaliar no lançamento se o site segue com Clash/General ou alinha com a IDV.
