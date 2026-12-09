# Checklist de lançamento

Itens abertos antes de colocar o site no ar. Cada um vira uma issue.

## Conteúdo
- [ ] Remover ou trocar "Rastreamento" (serviço não oferecido)
- [ ] Revisar a seção "Venha conhecer a sede" (não existe mais showroom)
- [ ] Confirmar se a Setec oferece portaria remota
- [ ] Validar "mais de 10.000 clientes" e "100% dos estados"
- [ ] Confirmar autorização para citar SEST SENAT
- [ ] Revisar se o link "Intranet" (gtidf.online) deve ficar no rodapé público
- [ ] Revisão final de texto (sem travessão, "26 anos")

## Conversão e rastreio
- [ ] Formulário: interesse em energia vai para `556121054220`; segurança para `556121054222`
- [ ] GA4, pixel da Meta e tag do Google Ads (com consentimento)
- [ ] Eventos: clique no WhatsApp, envio do formulário (com segmento)
- [ ] Repassar UTMs para a mensagem do WhatsApp

## SEO e GEO
- [ ] `<link rel="canonical">`, Open Graph e Twitter Card com imagem 1200x630
- [ ] Schema.org `LocalBusiness` (dois segmentos) e `FAQPage`
- [ ] `robots.txt`, `sitemap.xml` e `llms.txt`
- [ ] Favicon e `manifest.webmanifest`

## Qualidade
- [ ] Lighthouse mobile ≥ 90 em desempenho, acessibilidade, boas práticas e SEO
- [ ] Contraste AA em todas as seções
- [ ] Testar iPhone SE, iPhone 15, Android médio e desktop 1440px
- [ ] Remover assets não usados de `src/assets/` (alarme, cerca, monitoramento, portaria, rastreamento, showroom, logo-energia, logo-off) ou usá-los
- [ ] Página 404

## Infra
- [ ] Projeto na Vercel ligado a este repositório
- [ ] Domínio definido (setec.seg.br, setecenergia.com.br ou novo) e DNS
- [ ] Cabeçalhos de segurança e CSP conferidos em produção
- [ ] Aprovação final da diretoria
