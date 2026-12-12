# Identidade visual e integração com Hans UI

## Referências consultadas

O material original está em `G:\Meu Drive\Victor\Projetos\Pessoais\PLucia`. As páginas 2 a 5 de `IdentidadeVisualP'Luciapdf.pdf` documentam os símbolos de presente, cookies e agulha com linha, a paleta, as fontes e as variações do logo. `Perfil Insta.pdf.pdf` contém duas versões do selo com presente e assinatura. Use arquivo de marca exportado com boa definição, enquadramento e proporções preservadas.

Em `Prints do Protótipo`, os 23 prints mostram superfícies creme, títulos em marrom, botões e rodapé em vinho, fotos em destaque, modal de detalhe e sacola lateral. Preserve a hierarquia dessas escolhas e desenhe a grade do catálogo com superfícies claras para acomodar textos e preços com contraste. A marca usa Amsterdam 4, Kenao Sans Serif e Dumondi no manual. Reserve a escrita caligráfica para a assinatura ou destaques pontuais e valide direitos e arquivos para web. Proposta de fallback para o site com Georgia nos títulos editoriais e `system-ui` no corpo.

O perfil público apresenta os cookies como presentes e divulga encomendas pelo link da bio. Use fotos dos prints ou do Instagram como placeholders revisáveis em desenvolvimento e preview. Prefira arquivos locais disponíveis para esses ambientes, sem depender de URLs temporárias do Instagram. O painel será a origem das fotos oficiais dos produtos em produção. [Instagram da marca](https://www.instagram.com/p.lucia.artesanatos/)

## Paleta proposta

O [JSON completo](plucia-theme.json) contém 23 cores e segue o contrato `HansThemeCombination`. Ele é a referência da fase documental para o futuro arquivo de tema do frontend. Tons `strong` escurecem a cor de referência. Tons `neutral` são superfícies claras e opacas para manter a aparência consistente em diferentes fundos.

| Família ou função               | Origem                                                                          | Aplicação                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `primary`                       | Vinho oficial `#93172C` como `default`                                          | Marca, links ativos, botões principais, rodapé, foco e destaques                                                           |
| `secondary`                     | Marrom oficial `#49270F` como `default`                                         | Títulos, ações secundárias e ícones de marca                                                                               |
| `base`                          | Taupe oficial `#897364` como `default` e creme oficial `#E7E0D8` como `neutral` | Contornos e superfícies neutras, com `strong` para textos auxiliares                                                       |
| Acento decorativo               | Rosa terroso oficial `#BAA193`                                                  | Traços, ilustração e divisórias decorativas. Durante a implementação, usar um token de marca separado do objeto da Hans UI |
| `success`                       | Verde musgo proposto                                                            | Publicação concluída e confirmações                                                                                        |
| `danger`                        | Vermelho mais vivo que o vinho, proposto                                        | Erros e ações destrutivas, com texto e ícone                                                                               |
| `warning`                       | Âmbar terroso proposto                                                          | Alteração de disponibilidade, pendências e atenção                                                                         |
| `info`                          | Azul acinzentado proposto                                                       | Avisos informativos e ajuda                                                                                                |
| `backgroundColor` e `textColor` | Creme clareado `#F7F3EE` e marrom oficial `#49270F`                             | Fundo de página e texto padrão                                                                                             |

As combinações calculadas para texto branco no vinho e texto marrom no creme claro são aproximadamente 8,75:1 e 12,03:1. Branco com `base.default` tem 4,47:1, abaixo do mínimo AA de 4,5:1 para texto normal. Para botões e textos em superfícies neutras, use `base.strong` sobre `base.neutral` (6,56:1) ou uma variante de `primary` ou `secondary` compatível. O acento `#BAA193` é decorativo. Valide componentes reais, incluindo hover, foco e texto sobre foto com scrim, durante a implementação. [WCAG 2.2 · Contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Integração React planejada

O código local consultado está na versão `1.0.52`, com peer dependencies de React e React DOM 19. Confirme a versão publicada no bootstrap e fixe a versão validada no lockfile. O consumo é pelo pacote npm. O README Getting Started, o Color System, as páginas de componentes e os exports públicos da biblioteca são referências de implementação. [Getting Started](https://hans-ui-design-lib-doc.vercel.app/?path=/docs/getting-started--docs) · [Color System](https://hans-ui-design-lib-doc.vercel.app/?path=/docs/color-system--docs) · [npm](https://www.npmjs.com/package/hans-ui-design-lib)

Na entrada React, importe `hans-ui-design-lib/style.css` uma vez, valide o JSON como `HansThemeCombination` e execute `setHansTheme(theme, { clearDataTheme: true })` antes de montar a aplicação no navegador. O método aplica variáveis semânticas em `html` e `body`, inclusive para conteúdo em portais. Os componentes recebem a família nas props de cor e escolhem o tom pela variante. Por exemplo, `HansButton` usa `buttonColor="primary"` e `buttonVariant="default"`. Layout e espaçamento usam Tailwind e SCSS do app. Use `--primary-default-color`, `--base-neutral-color` e os demais tokens semânticos nos estilos de domínio. Verifique a ordem de importação e o efeito do reset de Tailwind sobre os componentes. [HansButton](https://hans-ui-design-lib-doc.vercel.app/?path=/docs/components-forms-button--docs)

| Uso                              | Composição planejada                                                                                                                                                                            |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Links, ações e ícones            | Links semânticos para navegação, `HansButton` para ações e `HansIcon` em controles com nome acessível                                                                                           |
| Destaques, categorias e produtos | `HansCard` com layout de imagem ou composição customizada conforme a legibilidade. `HansTag` para rótulos editoriais úteis e `HansCarousel` se houver imagens suficientes no hero ou na galeria |
| Filtros                          | Links ou controles semânticos que mantenham a seleção na URL. Avaliar `HansTabs` quando houver painéis de abas e `HansSelectOption` para seleção única em formulários                           |
| Detalhe e sacola                 | `HansModal` central para detalhe e `placement="right"` para a sacola. Validar Escape, contenção e retorno do foco, rolagem e comportamento mobile                                               |
| Contato e administração          | `HansInput`, `HansTextarea` em texto simples, `HansSelectOption`, `HansToggle` quando a regra for binária, `HansTable` para listagem quando adequada e input nativo para arquivos               |
| Estados                          | `HansLoading` para progresso de requisições, `HansMessage` para erro ou orientação persistente, `HansToast` para confirmação complementar e `HansPagination` se a quantidade de itens exigir    |

Os demais componentes do Storybook ficam disponíveis conforme surjam necessidades, incluindo Accordion para perguntas frequentes e Dropdown ou Popup para ações auxiliares. Confira a assinatura dos componentes no Storybook e nos tipos públicos da versão instalada. Teste as combinações em contexto e mantenha toda adaptação de domínio em `plucia-app`.
