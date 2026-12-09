# Política de segurança

## Como reportar
Não abra issue pública para vulnerabilidades. Use o [reporte privado do GitHub](https://github.com/Djonathan-DA/setec-site/security/advisories/new) ou escreva para contato@setec.seg.br com o assunto "Segurança do site".

Respondemos em até 5 dias úteis.

## O que o site faz para se proteger
- Página estática, sem backend e sem coleta de dados: o formulário só abre o WhatsApp.
- CSP restrita (só `self`, script inline por hash), HSTS, `nosniff`, `X-Frame-Options: DENY`, Referrer-Policy e Permissions-Policy (ver `vercel.json`).
- Bibliotecas de terceiros versionadas no repositório, sem CDN.
