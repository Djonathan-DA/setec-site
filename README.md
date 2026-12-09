# Setec Segurança e Energia | Site institucional

Site institucional do Grupo Setec: segurança eletrônica 24h e energia solar, em uma página só.
Conceito: **"Protege de noite. Energiza de dia."**

[![CI](https://github.com/Djonathan-DA/setec-site/actions/workflows/ci.yml/badge.svg)](https://github.com/Djonathan-DA/setec-site/actions/workflows/ci.yml)
![Status](https://img.shields.io/badge/status-pr%C3%A9--lan%C3%A7amento-orange)

> Status: redesign pronto e validado em localhost. Ainda **não está em produção**. Veja o [checklist de lançamento](docs/LAUNCH-CHECKLIST.md).

## Sumário
- [Stack](#stack)
- [Começando](#começando)
- [Estrutura](#estrutura)
- [Scripts](#scripts)
- [Documentação](#documentação)
- [Licença](#licença)

## Stack
| Camada | Escolha | Por quê |
|---|---|---|
| Marcação e estilo | HTML5 + CSS puro (custom properties) | Página única, sem build, carregamento rápido ([ADR 0001](docs/adr/0001-site-estatico-sem-framework.md)) |
| Interação | JavaScript puro (IIFE, sem dependências de runtime além das libs abaixo) | Simples de manter |
| Animação | GSAP 3.13 + ScrollTrigger + SplitText, Lenis (scroll suave) | Movimento de alto padrão com fallback para `prefers-reduced-motion` ([ADR 0002](docs/adr/0002-gsap-e-lenis.md)) |
| Fontes | Clash Display e General Sans (Fontshare), self-hosted em WOFF2 | Sem requisição a terceiros ([ADR 0003](docs/adr/0003-fontes-self-hosted.md)) |
| Hospedagem (planejada) | Vercel, deploy a cada push na `main` | Mesmo fluxo dos outros projetos da Setec |
| Conversão | Formulário que abre o WhatsApp com a mensagem montada | Sem backend e sem guardar dados pessoais |

## Começando
Pré-requisitos: Node.js 20+ (só para os scripts de qualidade; o site em si não tem build).

```bash
git clone https://github.com/Djonathan-DA/setec-site.git
cd setec-site
npm run dev        # http://localhost:5173
```

Sem Node: `cd src && python3 -m http.server 5173`.

## Estrutura
```
.
├── src/                   # tudo o que vai para produção
│   ├── index.html         # página única (hero, segurança, energia, públicos, cases, processo, FAQ, formulário)
│   ├── styles.css         # design tokens + componentes + responsivo (mobile primeiro)
│   ├── app.js             # relógio, ciclo noite/dia, canvas do hero, animações, formulário → WhatsApp
│   └── assets/            # imagens WebP, vídeo do hero, logos, fontes e libs de terceiros (vendor/)
├── docs/                  # arquitetura, design system, conteúdo, deploy, lançamento e ADRs
├── scripts/               # verificações usadas no CI
├── .github/               # CI, templates de issue e PR
└── vercel.json            # cabeçalhos de segurança e cache
```

## Scripts
| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor local em `src/` na porta 5173 |
| `npm run check` | Confere se todo arquivo referenciado no HTML/CSS existe |
| `npm run lint` | Valida o HTML com html-validate |
| `npm test` | `check` + `lint` (o mesmo que roda no CI) |

## Documentação
- [Arquitetura](docs/ARCHITECTURE.md)
- [Design system](docs/DESIGN-SYSTEM.md)
- [Conteúdo e fontes dos fatos](docs/CONTENT.md)
- [Deploy](docs/DEPLOYMENT.md)
- [Checklist de lançamento](docs/LAUNCH-CHECKLIST.md)
- [Decisões de arquitetura (ADRs)](docs/adr/)
- [Como contribuir](CONTRIBUTING.md) · [Segurança](SECURITY.md) · [Changelog](CHANGELOG.md)

## Licença
Código sob [MIT](LICENSE). Marca, logos, fotos, vídeos e textos são da Setec e **não** estão sob a MIT. Fontes e bibliotecas de terceiros seguem as próprias licenças. Detalhes em [NOTICE.md](NOTICE.md).
