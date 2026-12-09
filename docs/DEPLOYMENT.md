# Deploy

## Ambientes
| Ambiente | Onde | Gatilho |
|---|---|---|
| Local | `npm run dev` → http://localhost:5173 | manual |
| Preview | Vercel (URL por PR) | cada pull request |
| Produção | Vercel + domínio da Setec | merge na `main` |

## Vercel
- Framework preset: **Other**. Sem build command. Output directory: `src` (já definido em `vercel.json`).
- `vercel.json` aplica cabeçalhos de segurança (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors) e cache longo para `/assets/*`.
- Não há variáveis de ambiente. Se um dia houver (ex.: IDs de pixel), elas ficam só na Vercel, nunca no código.

## Fluxo
1. Branch a partir da `main` (`feat/...`, `fix/...`, `docs/...`).
2. `npm test` local.
3. Pull request com o template; CI precisa passar; conferir o preview no celular.
4. Merge na `main` publica em produção. Rollback: "Promote" de um deploy anterior na Vercel.

## Antes do primeiro deploy
Seguir o [checklist de lançamento](LAUNCH-CHECKLIST.md).
