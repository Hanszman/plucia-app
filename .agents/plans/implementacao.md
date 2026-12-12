# Plano de implementação · P’Lúcia Artesanatos

Leia o [mapa dos 23 prints](../docs/prototipo-e-telas.md) para os requisitos por tela e as [regras de negócio](../docs/regras-de-negocio.md) para os campos, operações, validações e cenários de aceite. Os scripts de fundação já estão no `package.json`.

## Objetivo e escopo

Apresentar o trabalho do ateliê e levar o visitante a uma conversa de encomenda pelos canais das proprietárias. O MVP terá catálogo responsivo de biscoitos, cookies e bonecas, páginas institucionais e um painel para configurar todo o catálogo, incluindo categorias, produtos, textos, destaques, preços, unidades de venda, status e fotos oficiais no Vercel Blob. Kits e outros mimos entram quando o sortimento for confirmado. A sacola com envio por WhatsApp é a proposta de fluxo baseada no protótipo. Carrinho com pagamento, estoque, frete automatizado e acompanhamento de pedidos ficam fora do MVP.

## Páginas e jornadas

| Rota                                         | Conteúdo e interação                                                                                                                                                               | Referência                                   |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| `/`                                          | Apresentação, atalhos de categorias, destaques do catálogo, como encomendar e chamada para o Sobre. Bloco para festas e depoimentos entram se houver conteúdo aprovado.            | `Inicio001–008`                              |
| `/catalogo`                                  | Filtros por categoria na URL, grade responsiva, estados de carregamento, vazio, erro e recuperação.                                                                                | `Catalogo001–004`                            |
| `/catalogo/:slug`                            | Detalhes, fotos, descrição, preço estimado ou sob consulta e unidade comercial. Abrir em modal a partir da grade e oferecer página para link direto, com conteúdo compartilhado.   | `Catalogo005`                                |
| Painel de sacola                             | Selecionar itens, ajustar quantidade, remover, ver subtotal dos itens com valor definido, revisar e abrir conversa com mensagem pronta. Oferecer cópia da mensagem e estado vazio. | `Catalogo006–008`                            |
| `/sobre`                                     | História de mãe e filha, processo artesanal e chamada para o catálogo. Linha do tempo condicionada a fatos aprovados.                                                              | `Sobre001–005`                               |
| `/contato`                                   | WhatsApp, Instagram e formulário local de assunto e mensagem que abre o WhatsApp. Informações comerciais após validação.                                                           | `Contato001–002`                             |
| `/admin/login`, `/admin/produtos` e subrotas | Login, sessão e logout. Listar, criar, editar, arquivar e publicar produtos. Gerenciar fotos com prévia, capa, texto alternativo e ordem.                                          | Fluxo administrativo do `hans-portfolio-app` |

Navegação pública inclui Início, Catálogo, Sobre e Contato. O admin é acessível por URL e protegido por sessão. A grade, o detalhe e a sacola devem compartilhar regras de disponibilidade e unidades. Assuntos e quantidades aparecem de forma legível na mensagem. A conversa é aberta por ação explícita e a confirmação da encomenda ocorre com as proprietárias.

Se a sacola persistir no navegador, grave somente IDs e quantidades. Antes da revisão, revalide preços, unidades e disponibilidade pela API, informe mudanças e mantenha itens sob consulta fora da soma. Formate valores em BRL e calcule somas em centavos. Nome e mensagem do formulário ficam no fluxo local até o envio pelo visitante. Dados demonstrativos do protótipo são apenas referências de estrutura.

## Implementação em etapas

1. **Fundação** — iniciar os dois repositórios com stack definida, lockfiles, scripts, CI e configurações por ambiente. Montar shell, navegação, rotas e layout responsivo. Integrar o tema Hans UI e testar a renderização de botões, cards e modais.
2. **Catálogo público** — implementar schema e seed demonstrativo na API, leitura pública e contrato Swagger. Implementar filtros, cards, detalhe com URL direta e estados assíncronos. Mostrar apenas conteúdo publicado.
3. **Páginas e encomenda** — implementar Início, Sobre e Contato. Após validar o fluxo de sacola, integrar quantidade, revisão, cópia e envio pelo WhatsApp. Usar textos e material provisório identificados nos ambientes de desenvolvimento.
4. **Admin e mídia** — integrar login, sessão e logout. Entregar gestão de categorias e produtos, configuração comercial, publicação, arquivamento, recuperação de rascunho e galeria com upload ao Vercel Blob, prévia, ordem e capa. Testar renovação de página, link direto, edição concorrente, falha de upload e transição de rascunho para catálogo público.
5. **Homologação e Vercel** — testar em celular, desktop e teclado. Verificar contraste, legibilidade, imagens otimizadas, metadados e navegação por URL direta. Conectar projetos Vercel separados, encaminhar `/api/v1` antes do fallback da SPA e reservar banco e storage próprios por ambiente. Testar cookies, saúde, login e mídia em preview antes da publicação.

## Critérios de aceite

- Uma pessoa consegue abrir um link direto, navegar pelas categorias, ver um produto e chegar ao canal de encomenda. Valor, unidade e disponibilidade vêm do catálogo publicado.
- As duas proprietárias conseguem entrar com contas individuais, publicar e atualizar produtos e fotos, escolher a capa e retirar produtos do catálogo. A API bloqueia as funções administrativas para visitantes.
- O mesmo sistema de cores atende o catálogo e o painel. Textos, controles, foco e alertas são verificáveis em celular e desktop. Use `lang="pt-BR"`, títulos semânticos, formatos locais, imagens dimensionadas e alternativa textual apropriada.
- CI e validação final passam com build, TypeScript, lint sem avisos, Prettier e cobertura de 100% nas quatro métricas. Faça smoke test integrado incluindo upload, publicação e atualização de preço da sacola, se ela fizer parte da entrega.

## Decisões para homologar

- Confirmar se o lançamento inclui sacola ou começa com contato direto do produto e do formulário.
- Confirmar catálogo inicial, diferenças entre Biscoitos e Cookies, disponibilidade de Bonecas e Outros, preços por unidade ou caixa, formas de encomenda, prazos, quantidades mínimas e áreas atendidas.
- Validar WhatsApp de encomendas, história, depoimentos, textos das páginas, fotos oficiais, variantes do logo e uso das fontes na web.
- Definir domínio, provedor PostgreSQL, política de mídia e configuração de preview com as proprietárias antes do deploy.

Veja a [identidade e a integração Hans UI](../docs/identidade-e-design-system.md). O roteiro técnico correspondente fica em `plucia-api/.agents/plans/implementacao.md`.
