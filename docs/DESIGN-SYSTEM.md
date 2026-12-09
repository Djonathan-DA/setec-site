# Design system

Fonte da verdade: as custom properties no topo de `src/styles.css` (`:root`). Mude lá, nunca valores soltos.

## Cores
| Token | Valor | Uso |
|---|---|---|
| `--ink` | `#11171a` | Fundo mais escuro (noite) |
| `--noite` | `#161d20` | Fundo das seções escuras |
| `--grafite` | `#232d30` | Petróleo da marca: texto em fundo claro, superfícies |
| `--grafite-2` | `#2a3539` | Superfície elevada no escuro |
| `--creme` | `#ebebdc` | Creme da marca: texto no escuro, fundo claro |
| `--creme-2` | `#f4f4ec` | Fundo claro alternativo |
| `--pedra` | `#a2aaa6` | Texto secundário no escuro |
| `--bordo` | `#721717` | Vermelho da marca, só acento |
| `--cta` | `#9b1f1f` | Botão principal |
| `--sol` | `#f0b44c` | Estado "dia" (energia) |
| `--linha` / `--linha-esc` | rgba | Divisores no escuro / no claro |

Contraste mínimo: WCAG AA (4,5:1 para texto normal).

## Tipografia
| Token | Família | Uso |
|---|---|---|
| `--fd` | Clash Display (400 a 700) | Títulos e números |
| `--fb` | General Sans (400 a 700) | Corpo, botões, formulário |

Fallbacks: Arial Narrow e Helvetica Neue/Arial.

## Espaço, forma e movimento
| Token | Mobile | ≥ 720px |
|---|---|---|
| `--gutter` | 1.25rem | 2.5rem |
| `--header` | 64px | 76px |
| `--radius` | 28px | 40px |
| `--section` | `clamp(5.5rem, 20vw, 11rem)` | idem |
| `--ease` | `cubic-bezier(.22,.8,.16,1)` | idem |

## Breakpoints (mobile primeiro)
- Base: até 719px
- `@media (min-width:720px)`: tablet e desktop
- `@media (min-width:1080px)`: desktop largo
- `@media (hover:hover) and (pointer:fine)`: efeitos de mouse (luz que segue o cursor)

## Regras
- Fotos reais da Setec. Imagem de IA só com o aviso "Imagem ilustrativa produzida por inteligência artificial."
- Sem `#fff` e `#000` puros.
- Toda animação precisa ter versão estática com `prefers-reduced-motion`.
