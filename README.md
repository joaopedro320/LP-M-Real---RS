# M Marmoraria Real | Landing page

LP da **Marmoraria Real** (Bom Princípio/RS), cliente QH4 Growth desde 02/12/2026, produto **High Ticket Stones**.
HTML, CSS e JS puros, sem build. Pronta para subir na Vercel (plano gratuito) ou em qualquer hospedagem estática (Hostinger).

## Estrutura

```
M Marmoraria Real/
├── index.html            LP principal (todas as regiões) -> WhatsApp (51) 99685-7305
├── porto-alegre/
│   └── index.html        LP Porto Alegre, região metropolitana e litoral -> WhatsApp (51) 99982-8020
├── obrigado.html         página de obrigado (dispara thank_you_view e redireciona pro WhatsApp)
├── 404.html              erro 404 personalizado
├── assets/
│   ├── css/style.css
│   ├── js/tracking.js    CONFIGURAÇÃO: números de WhatsApp, webhook, conversões
│   ├── js/main.js        biblioteca de rochas, guia de escolha, galeria, formulário
│   └── img/              fotos do cliente em .webp, logos, favicons, og-image.jpg
├── robots.txt
├── sitemap.xml
├── site.webmanifest
├── vercel.json           cache das imagens e cabeçalhos de segurança
├── README.md
└── TRACKING-QH4.md       onde colar GTM, Pixel, gtag e quais eventos existem
```

## Como publicar na Vercel

1. Vercel > Add New > Project > arraste a pasta `M Marmoraria Real` (ou suba num repositório e importe).
2. Framework preset: **Other**. Sem build command, output = raiz.
3. Deploy. Depois, em Settings > Domains, adicione `marmorariareal.com.br` e `www.marmorariareal.com.br`.
4. O domínio está no Registro.br (o site atual é Wix). Aponte o DNS para a Vercel só quando a LP estiver aprovada, para não derrubar o site atual antes da hora.

## Pendências antes de publicar

- [ ] **GTM / Pixel / gtag**: colar nos slots indicados (ver TRACKING-QH4.md).
- [x] **Números de WhatsApp** (definido pelo Thiago em 14/12/2026): são 2 LPs.
      `/` → todos os contatos em (51) 99685-7305 (config em `assets/js/tracking.js`).
      `/porto-alegre/` → todos os contatos em (51) 99982-8020 (sobrescrito no script logo após o tracking.js em `porto-alegre/index.html`),
      sem a comunicação de localização da Serra Gaúcha.
- [ ] **Link do perfil no Google** no botão "Ver avaliações no Google" (hoje aponta para uma busca no Google). Comentário `PENDÊNCIA` no index.html.
- [ ] **Webhook do Apps Script** (opcional) em `tracking.js > webhookUrl`. Sem webhook, o formulário manda a mensagem completa direto pro WhatsApp.
- [ ] **Domínio/canonical**: está `https://www.marmorariareal.com.br/`. Se a LP for para outro endereço, trocar canonical, og:url, og:image, JSON-LD, robots.txt e sitemap.xml.
- [ ] Endereço completo da fábrica não veio no briefing. Se o cliente quiser, adicionar no JSON-LD (`address`) e no rodapé.

## Vocabulário do cliente (alinhado em 12/2026)

- "Rocha" ou "material", nunca "pedra".
- "Cuba usinada", nunca "cuba esculpida".
- "Espelho", nunca "frontão".
- Nome completo do material, com iniciais maiúsculas (ex.: Quartzito Krystalus).
- Medição "mediante agendamento"; região "Litoral Norte Gaúcho"; não dizer "maquinário italiano".
- Dolomíticos sempre com "Mármore" antes (ex.: Mármore Dolomítico Valentino).
- A lâmina é "Laminatto Carrara Lugano" (não "Calacata Lugano").
- A escada em concreto do projeto Kouros não leva rocha: não usar como exemplo de escada revestida.
- Ao mudar CSS/JS, subir o `?v=` nas tags `<link>`/`<script>` para não servir arquivo antigo em cache.

## Fonte do conteúdo

Tudo veio do briefing (formulário Briefing + Site) e da ficha de onboarding do cliente. Nada foi inventado:
- Fundação em 1995, pioneira na região, sucessão para a nova geração.
- Fábrica em Bom Princípio, ~40 km de Caxias e ~80 km de Porto Alegre; atende Serra Gaúcha (Gramado, Canela, Nova Petrópolis), Porto Alegre e Litoral Norte Gaúcho (alinhado com o cliente).
- 12 colaboradores; serra ponte, politriz, 45° e uma máquina de rebaixo italiano (o maquinário não é italiano).
- Materiais e ambientes listados no briefing; destaque para quartzitos, dolomíticos, quartzo e importados (pedido do cliente).
- Recursos técnicos (cuba usinada, rebaixo americano, rebaixo italiano, saia ripada, torre de tomada oculta): assuntos que o cliente pediu para abordar.
- Trabalham com amostras e compram a chapa conforme a venda; entrega sempre impermeabilizada com Bellinzoni; medições mediante agendamento.
- Nomes dos materiais e ambientes de cada foto vêm dos nomes dos arquivos enviados pelo cliente.
- Textos de "família" (quartzito, dolomítico etc.) são características gerais de cada tipo de rocha, sem promessa de garantia.
- **Sem depoimentos**: o cliente respondeu "disponível no Google", então a LP leva para o perfil em vez de reproduzir avaliações.
- Identidade: cores #a61e22 e #eaaa22, fonte Questrial e fundo claro, como pedido no briefing.
- Referências do cliente: cjmarmores.com (simplicidade, autoridade) e pedrariaivoti.com.br (interatividade). Daí a biblioteca de rochas e o guia de escolha.

## O que a página tem

- Hero em tela cheia com a sala/cozinha em dolomítico Calacata, losango da logo desenhado na entrada e parallax leve.
- **Biblioteca de rochas** interativa: 6 famílias, 21 materiais, fotos reais com miniaturas e CTA de WhatsApp com o nome do material.
- **Guia "Qual pedra combina com o seu projeto?"**: 3 perguntas, sugere um material e preenche o campo de material do formulário.
- Recursos técnicos em acordeão, galeria de projetos com filtro por ambiente e lightbox, atendimento em 4 etapas, história e estrutura, regiões, chamada para arquitetos, avaliações no Google, FAQ e formulário.
- Formulário com botão desabilitado até tudo estar válido, máscara de telefone e **roteamento por região** para o WhatsApp certo.
- Botão flutuante de WhatsApp, rodapé com "Desenvolvido por QH4 Growth".

## Rastreamento

Eventos no dataLayer: `whatsapp_click` (com `wa_local`), `form_start`, `generate_lead`, `thank_you_view`, e extras `material_view` e `guia_resultado`. Detalhes em TRACKING-QH4.md.
Script do IVO instalado na index e na obrigado (`data-lp="lp-marmoraria-real"`), fora da 404.

## Checklist de SEO

- [x] Title e meta description com nicho e cidade
- [x] H1 com "Marmoraria" e "perto de você"
- [x] Canonical, robots meta, Open Graph completo, Twitter Card
- [x] JSON-LD HomeAndConstructionBusiness + FAQPage (FAQ só com fatos do briefing)
- [x] robots.txt, sitemap.xml, site.webmanifest, favicons
- [x] Imagens .webp com width/height (CLS), lazy load fora da primeira dobra, preload da imagem do hero
- [x] obrigado.html com noindex; 404 personalizada
- [x] Responsivo, foco visível no teclado, respeita "reduzir movimento"
