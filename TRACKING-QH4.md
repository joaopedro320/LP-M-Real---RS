# TRACKING-QH4 | Marmoraria Real

Os slots `[QH4 SLOT n]` estão marcados com comentários grandes no código, iguais em index.html, obrigado.html e 404.html.

| Slot | Onde | O que colar |
|---|---|---|
| 1 | `<head>`, o mais alto possível | Script do Google Tag Manager (`GTM-XXXXXXX`) |
| 2 | `<head>` | Verificações de domínio (Meta, Search Console) |
| 3 | `<head>` | Meta Pixel direto, **só se não usar GTM** |
| 4 | `<head>` | gtag.js do Google Ads / GA4 direto, **só se não usar GTM** |
| 5 | logo após `<body>` | `<noscript>` do GTM |
| 6 | antes de `</body>` | Scripts de terceiros (Clarity, chat etc.). O IVO já está aqui |
| 7 | `assets/js/tracking.js` | Números de WhatsApp por região, webhook do Apps Script, rótulos de conversão |
| 8 | `obrigado.html` (script) | Conversão da página de obrigado se usar gtag/Pixel direto |

## Eventos do dataLayer

Todos levam `lp: "lp-marmoraria-real"`.

| Evento | Quando | Parâmetros |
|---|---|---|
| `whatsapp_click` | Clique em qualquer botão de WhatsApp | `wa_local`: `hero`, `flutuante`, `biblioteca`, `guia`, `arquitetos`, `rodape` |
| `form_start` | Primeira interação com o formulário | |
| `generate_lead` | Envio válido do formulário | `regiao`, `fase`, `material` |
| `thank_you_view` | Abertura da obrigado.html | |
| `material_view` | Clique em um material na biblioteca | `material` |
| `guia_resultado` | Fim do guia de escolha | `material`, `ambiente`, `prioridade`, `tom` |

## Sugestão de configuração no GTM

- Conversão principal (Google Ads e Meta Lead): gatilho de evento personalizado `thank_you_view` (ou `generate_lead`).
- Conversão secundária (Contato): `whatsapp_click`. A variável `wa_local` mostra qual botão gera mais conversa.
- GA4: enviar todos os eventos acima como eventos com os mesmos parâmetros.

## Sem GTM

Preencha `conversions.googleAdsLead` / `googleAdsWhatsapp` em `tracking.js` com `AW-XXXXXXX/rotulo`. O `qh4Track` já dispara `gtag('event','conversion')` e `fbq('track','Lead'|'Contact')` se o gtag ou o Pixel estiverem na página.

## Formulário

- Com `webhookUrl`: envia JSON (nome, whatsapp, regiao, cidade, ambientes, fase, material, mensagem, origem, pagina) para o Apps Script, abre obrigado.html e redireciona para o WhatsApp da região com "Olá, acabei de preencher o formulário no site. Aguardo mais informações."
- Sem `webhookUrl` (configuração atual): abre obrigado.html e redireciona para o WhatsApp da região com a mensagem completa, todos os campos preenchidos.
