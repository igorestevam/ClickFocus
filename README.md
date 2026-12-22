<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/clickfocus-logo-dark.svg">
    <img src="assets/clickfocus-logo.svg" alt="Logotipo ClickFocus" width="540">
  </picture>
  <p><strong>A atenção do seu cliente onde realmente importa.</strong></p>
  <p>Landing pages para apresentar pequenos e médios negócios e facilitar o contato com potenciais clientes.</p>
</div>

# ClickFocus — site oficial e portfólio

A **ClickFocus** é uma iniciativa especializada na criação de landing pages para pequenos e médios negócios. Este repositório reúne o site institucional, a apresentação dos serviços e as prévias de cinco projetos demonstrativos.

**Tom dos textos:** o público é formado por donos de negócio que não são da área de tecnologia. Os textos evitam jargão ("copy", "mobile-first", "briefing" etc.) e explicam em uma frase os termos inevitáveis, como domínio e hospedagem.

## Funcionalidades

- Apresentação da marca, serviços e etapas de criação.
- Portfólio com detalhes dos projetos e links para demonstração.
- Perguntas frequentes sobre escopo, prazos, domínios e resultados.
- Formulário de briefing para solicitação de orçamento pelo WhatsApp Business da ClickFocus.
- Canais de contato publicados: WhatsApp Business, e-mail e horários de atendimento.
- Design responsivo, menu mobile e componentes interativos.
- Código independente do SITE123, com HTML, CSS e JavaScript puro.

### Experiência "Modo Foco"

A página demonstra na prática o conceito da marca — atenção onde importa:

- **Cursor-visor** (desktop): cantos de câmera que "travam" em botões e links.
- **Hero com autofoco**: o título entra desfocado, "caça" o foco e trava no destaque; ao fundo, um campo de pontos (canvas) reage à posição do cursor.
- **Comparador "Sem foco × Com foco"**: ilustração arrastável (mouse, toque ou teclado) com um negócio fictício.
- **Serviços em bento** com mini-demonstrações animadas (layout, paleta, copy, responsividade, semântica e publicação).
- **Portfólio em rolagem horizontal** fixada no desktop, cada projeto com as cores da própria marca; no celular vira uma lista vertical.
- **Troca de acabamento da cozinha** no cartão Veio & Prumo: o visitante escolhe entre três acabamentos e pode levar a escolha para o pedido de orçamento (linha opcional e removível). Imagens fotorrealistas (renderizadas em Blender) em `assets/cozinha/`, baixadas só perto do cartão ou ao abrir o modal.
- **Prévia ao vivo** da mensagem que será aberta no WhatsApp enquanto o formulário é preenchido.
- Respeita `prefers-reduced-motion`, funciona sem JavaScript (conteúdo visível) e mantém navegação por teclado.

## Portfólio demonstrativo

| Projeto | Conceito visual | Demonstração |
| --- | --- | --- |
| **Solare Beach Tennis** | Arena de beach tennis: areia, azul-marinho e laranja | pasta `../solare-beach-tennis` (publicar no Vercel) |
| **Veio Marcenaria** | Marcenaria sob medida: madeira, verde musgo e café | pasta `../veio-marcenaria` (publicar no Vercel) |
| **Serena Estética** | Marfim, areia, verde-sálvia e dourado discreto | [Ver site](https://serena-glow-appointments.vercel.app/) |
| **Black Crown Barber Studio** | Barbearia premium, preto e dourado | [Ver site](https://black-crown-ten.vercel.app/) |
| **VOLT Training Club** | Academia, preto e vermelho | [Ver site](https://volt-training-club.vercel.app/) |

> **Transparência:** Solare, Veio, Serena, Black Crown e VOLT são **marcas fictícias** criadas como projetos de portfólio. Não são clientes atendidos, não representam casos de sucesso comercial e não comprovam resultados de marketing. As prévias na ClickFocus são ilustrativas.

### Links das demonstrações Solare e Veio

Os botões **Visitar site** dessas duas demonstrações ficam escondidos até a URL ser configurada. Depois de publicar cada pasta no Vercel, cole os endereços no início de `assets/app.js`:

```js
const DEMO_URLS = {
  solare: 'https://SEU-ENDERECO.vercel.app/',
  veio: 'https://SEU-ENDERECO.vercel.app/'
};
```

## Como funcionam os orçamentos

O site **não calcula preços nem envia propostas automaticamente**. O objetivo do formulário é organizar o briefing e direcionar o visitante ao atendimento.

1. O visitante preenche o nome (único campo obrigatório) e, se quiser, o nome do negócio, o ramo, o tipo de projeto e uma descrição. Não pedimos e-mail nem telefone: a conversa continua no WhatsApp, onde o número já chega junto com a mensagem.
2. O botão **Continuar no WhatsApp** abre uma conversa com as informações preenchidas para o número oficial **(27) 99224-9680**.
3. **O próprio visitante precisa confirmar o envio da mensagem no WhatsApp**.
4. O atendimento analisa a solicitação e envia uma proposta individual, incluindo escopo, prazo, valor, revisões e possíveis custos adicionais.

O site **não recebe pagamentos nem possui backend ou banco de dados para salvar formulários**. Sem o WhatsApp configurado, o botão somente **copia o briefing** — nada é enviado à ClickFocus.

### Canais de contato configurados

- **WhatsApp Business:** [(27) 99224-9680](https://wa.me/5527992249680)
- **E-mail de contato:** [igorestevam1900@gmail.com](mailto:igorestevam1900@gmail.com)
- **Site:** https://clickfocus.com.br/

Os dados oficiais estão concentrados no início de `assets/app.js`:

```js
const WHATSAPP_BUSINESS = '5527992249680'; // DDI + DDD + número
const CONTACT_EMAIL = 'igorestevam1900@gmail.com';
```

O formulário abre o WhatsApp com um briefing preenchido, mas o visitante precisa **confirmar o envio** no aplicativo. O botão de WhatsApp e o endereço de e-mail também aparecem na área de contato. Revise estes dados sempre que mudar de número ou e-mail.

### Horários de atendimento

Horário confirmado para atendimento comercial por mensagens:

- **Segunda a sexta:** das **12h às 19h** (horário de Brasília).
- **Sábado:** das **11h às 14h** (horário de Brasília).
- **Domingos e feriados:** sem horário fixo definido.

Mensagens podem ser enviadas a qualquer momento, mas as respostas são realizadas conforme a disponibilidade durante o horário informado. O mesmo horário deve ser configurado no perfil do WhatsApp Business e, caso a rotina mude, atualizado aqui e na página. Não anunciamos atendimento 24 horas nem respostas imediatas.

## Links por segmento (prospecção)

Para mensagens de prospecção, use o endereço do site com `?seg=`:

- `https://clickfocus.com.br/?seg=marcenaria`: mostra primeiro o projeto Veio & Prumo e já marca "Marcenaria e móveis planejados" no formulário.
- `https://clickfocus.com.br/?seg=esportes`: mostra primeiro Solare e VOLT e já marca "Esportes e academias".

É a mesma página, sem cópias: o endereço canônico continua sendo o principal. Os segmentos ficam no objeto `SEGMENTS`, no início de `assets/app.js`.

## Medição de acessos (Umami Cloud)

A medição usa o ID do site em `UMAMI_WEBSITE_ID`, no início de `assets/app.js` (apagar o valor desliga tudo, sem carregar script de terceiros). Só são contadas visitas em `clickfocus.com.br` e `www.clickfocus.com.br` (`data-domains`): prévias da Vercel e testes locais ficam de fora. **Se o site mudar de endereço, atualize esse domínio no código e no painel do Umami.**

Eventos enviados (nenhum leva nome, telefone ou texto digitado):

| Evento | Quando acontece | Dados |
| --- | --- | --- |
| `orcamento-clique` | Clique em qualquer botão "Solicitar orçamento" | `origem` (topo, hero, barra-celular, menu-celular…) |
| `whatsapp-direto` | Clique em um link direto para o WhatsApp | `origem` |
| `projeto-abrir` | Abertura dos detalhes de um projeto | `projeto` |
| `demo-visitar` | Clique para visitar um site demonstrativo | `site` |
| `comparador-usar` | Primeira interação com o comparador | — |
| `faq-abrir` | Abertura de uma pergunta frequente | `pergunta` (número) |
| `formulario-inicio` | Primeira digitação ou escolha no formulário | — |
| `formulario-whatsapp` | Clique em "Continuar no WhatsApp" com o formulário válido | `ramo`, `projeto` |
| `link-segmento` | Visita por um link `?seg=` | `segmento` |

`formulario-whatsapp` é **intenção de contato**: mostra que o WhatsApp foi aberto, não que a mensagem foi enviada nem que houve contratação.

## Identidade visual

- **Paleta principal:** preto `#0B0B10`, roxo elétrico `#8B3DFF` e branco.
- **Tipografia:** Space Grotesk (títulos, com destaques em degradê roxo), Inter (texto) e JetBrains Mono (rótulos).
- **Marca:** logotipo vetorizado a partir do desenho aprovado de **página/janela + cursor**.

Arquivos em `assets/`:
- `clickfocus-logo.svg` — versão clara com a marca original, exibida neste README;
- `clickfocus-logo-dark.svg` — versão adaptada para o fundo escuro do cabeçalho e do rodapé;
- `favicon.svg` — ícone derivado da mesma marca, com **fundo transparente** e contraste adaptado ao tema do navegador.
- `fonts/` — Space Grotesk, Inter e JetBrains Mono hospedadas no próprio site (licença SIL OFL 1.1). As fontes que só aparecem nas miniaturas do portfólio continuam vindo do Google Fonts, sem bloquear o carregamento.

Os ícones são SVGs do Font Awesome Free 6.7.2 (licença CC BY 4.0), embutidos no início do `index.html`. Para usar um ícone novo, copie o `<symbol>` correspondente para esse bloco e use `<i class="ico ico--nome"><svg …><use href="#ico-nome"/></svg></i>`.

## Rodar localmente

Sem instalação de dependências ou build:

```bash
python -m http.server 8000
```

Abra [http://localhost:8000](http://localhost:8000) ou abra `index.html` diretamente no navegador.

## Organização

```text
├── index.html
├── README.md
└── assets/
    ├── app.js
    ├── site.css
    ├── clickfocus-logo.svg
    ├── clickfocus-logo-dark.svg
    └── favicon.svg
```

## Página de links para a bio do Instagram

A ClickFocus também oferece uma página independente em [**clickfocus.com.br/links**](https://clickfocus.com.br/links), servida por `links.html` usando `assets/links-bio.css`, com rota `/links` configurada em `vercel.json` e cópia de compatibilidade em `links/index.html`. Ela reúne **WhatsApp Business, site oficial, portfólio demonstrativo e e-mail**.

- **Importante:** não há botão ou link da landing page principal (`index.html`) para essa página. Ela existe apenas como destino do link colocado na bio ou compartilhado diretamente.
- A URL é pública para quem a conhece; **não é uma página protegida por senha nem limitada tecnicamente a cliques do Instagram**. O `noindex,nofollow` é apenas uma solicitação aos mecanismos de busca, não um controle de acesso.
- Para adicionar ou remover opções no futuro, edite as âncoras dentro de `<nav class="links-list">` em `links/index.html` e publique normalmente pelo GitHub/Vercel.
- O visual usa a identidade da ClickFocus e os mesmos arquivos oficiais de logo/favicon, referenciados por caminhos absolutos (`/assets/`) para funcionar em `/links` e `/links/`.
- Os links de site e portfólio apontam para o domínio atual `https://clickfocus.com.br/`, e podem ser atualizados se o endereço mudar.

## Hospedagem

- **Domínio:** `clickfocus.com.br`, registrado no Registro.br, com DNS no Cloudflare.
- **Site:** Cloudflare Workers com arquivos estáticos (plano gratuito, uso comercial permitido), publicado automaticamente a cada mudança na branch `main` (`npx wrangler deploy`). Não há etapa de build: a pasta publicada é a raiz do repositório, menos o que está em `.assetsignore`. A rota `/links` funciona sem configuração, porque o Cloudflare serve `links.html` nesse endereço.
- **Endereço antigo:** o projeto na Vercel continua existindo só para redirecionar `clickfocusbr.vercel.app` para o domínio novo (regra `redirects` no `vercel.json`), preservando links já compartilhados.

## Publicação e responsabilidade comercial

O site pode ser hospedado em qualquer provedor compatível com páginas estáticas, **desde que o plano permita uso comercial**. O plano Hobby da Vercel é restrito a uso pessoal/não comercial; consulte [os termos da Vercel](https://vercel.com/docs/plans/hobby) antes de divulgar o serviço. Domínio, hospedagem, licenças, imagens e outros serviços externos devem ser informados separadamente na proposta, quando aplicáveis. A ClickFocus **não promete volume de visitas, leads ou vendas**.

---

**ClickFocus** · Portfólio demonstrativo · © 2026
