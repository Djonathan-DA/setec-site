# Como contribuir

## Fluxo
1. Abra uma issue (bug, melhoria ou conteúdo) usando os templates.
2. Crie um branch a partir da `main`: `feat/…`, `fix/…`, `content/…`, `docs/…`.
3. Commits no padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/): `feat: …`, `fix: …`, `docs: …`, `chore: …`.
4. Rode `npm test` antes de abrir o PR.
5. PR com o template preenchido. O CI precisa passar e o preview da Vercel precisa ser conferido no celular.
6. Atualize o `CHANGELOG.md` em `[Unreleased]`.

## Regras do projeto
- Mobile primeiro. Teste em 375px, 390px e 1440px.
- Tokens em `styles.css` (`:root`); nada de cor ou espaço solto.
- Toda animação com versão para `prefers-reduced-motion`.
- Texto: sem travessão, "26 anos", todo número com fonte em `docs/CONTENT.md`.
- Nenhuma chave, token ou senha no código. Configuração sensível só na Vercel.
- Imagens em WebP com `width` e `height`.
