@AGENTS.md

# Site Lu Ateliê (padrão UC Site Kit, protocolo v5)

- Conteúdo, contatos, fotos e IDs públicos: só em `site.config.ts`. Componentes não têm texto fixo de cliente.
- Rastreamento: `lib/tracking.ts`. Toda conversão chama `registrarConversao(evento)`, que empurra no dataLayer
  (o GTM distribui para GA4, Google Ads e Meta) e grava em `public.site_leads` via RPC `registrar_lead_site`.
  Eventos: whatsapp_click, form_submit, call_click. Nunca disparar fbq/gtag direto no código: tudo passa pelo GTM.
- Segredos (token CAPI etc.) nunca entram no código nem no Supabase de briefing: só variáveis da Vercel.
- Briefing de origem: `public.site_briefings` (Supabase uc-dashboard), site em `public.sites` com slug `lu-cortinas`.
- Antes de publicar: `npm run build` sem erro, Lighthouse mobile 90+, testar clique no WhatsApp e o formulário.
- Copy em português do Brasil, sem travessão, sem rótulos em caixa alta.
