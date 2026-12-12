# Regras de negócio · Catálogo e encomendas

## Limites do produto

A P’Lúcia Artesanatos é um ateliê de mãe e filha. Visitantes descobrem produtos, montam uma lista de interesse e conversam com as proprietárias para acertar a encomenda. O catálogo e seus dados comerciais são gerenciados pelo admin. Valores, datas e disponibilidade finais são combinados no atendimento. A proposta usa a sacola do protótipo como preparação de mensagem. Carrinho transacional, pagamento, cálculo de frete, estoque e acompanhamento de pedidos ficam fora desse fluxo.

## Catálogo e origem dos dados

| Elemento                     | Regra                                                                                                                                                                                                                                                                                  |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Categorias                   | Nome, slug, ordem e estado ativo são configuráveis no painel. A proposta inicial usa Biscoitos, Cookies, Bonecas e Outros. “Todos” é uma opção de navegação. Evitar desativar/remover categoria com produtos publicados sem antes mover ou arquivar esses produtos.                    |
| Produtos                     | As duas operadoras podem cadastrar, editar, publicar, retirar da vitrine, arquivar e restaurar para rascunho. Administram nome, categoria, posição, resumo, descrição, etiqueta, destaque, unidade comercial, preço, informações relevantes de composição ou personalização e galeria. |
| Preço                        | Armazenar BRL em centavos inteiros. A operadora define o valor por unidade de venda ou marca “Sob consulta”. Preço informado deve ser positivo. Nenhuma parte da vitrine usa preço do protótipo como valor oficial.                                                                    |
| Unidade de venda             | A unidade é a oferta comprada uma vez: peça, kit, caixa com 20 ou pacote de 250 g, por exemplo. Quantidade 2 de uma caixa com 20 representa duas caixas. Descreva unidade e conteúdo claramente no admin, card, detalhe e mensagem.                                                    |
| Visibilidade                 | Somente produto publicado de categoria ativa aparece em listagens e links públicos. Destacar controla a seleção da home, mantida pela API. Se um produto sair de publicação, deixe de servir o detalhe e as imagens públicas dele.                                                     |
| Conteúdo institucional       | Textos da marca, história, fotos editoriais, depoimentos, número de contato e regras gerais podem começar em configuração editorial validada. A edição administrativa definida neste escopo é a do catálogo.                                                                           |
| Produtos e fotos provisórios | Dados fictícios de demonstração podem alimentar desenvolvimento e preview. Em produção, a lista e os preços são dados das proprietárias. Produtos reais em rascunho servem para revisão antes de publicar.                                                                             |

## Fluxo administrativo

1. A operadora abre `/admin/login`, entra com conta individual, chega à listagem e pode atualizar a página sem perder uma sessão ainda válida. Em sessão expirada, encaminhar ao login e explicar a situação. O backend autoriza cada leitura ou escrita administrativa.
2. A lista mostra miniatura, nome, categoria, preço e unidade, status, destaque e ações. Permita filtrar por categoria e situação, com estados de carregamento, falha e nenhum resultado. A lista administrativa inclui rascunhos e arquivados.
3. O formulário tem grupos de identificação, apresentação, dados comerciais e mídia. Valide categoria, nome, preço, unidade e limites de conteúdo no cliente para orientar o preenchimento e novamente no servidor. Se a mudança falhar, preserve os dados já preenchidos para retentar. Diferencie sucesso, campo inválido e conflito de alteração concorrente.
4. A galeria permite incluir fotos, acompanhar o envio, editar alt, reordenar e escolher a capa ao movê-la para o início. Na troca da capa, primeiro envie e confirme a nova. A retirada da última foto de um item publicado exige despublicar o produto ou garantir uma substituta. Preview de mídia em rascunho exige sessão.
5. Salvar rascunho e publicar são ações explícitas. Publicar exige categoria ativa, nome, slug único, descrição, unidade de venda, modalidade de preço e capa íntegra. Editar um produto já publicado atualiza a vitrine após salvar. Arquivar requer confirmação, preserva a edição e remove o item da leitura pública. Restaurar retorna ao rascunho. Exclusão física do produto pode ser adiada. Informe que sair com alterações pendentes descarta mudanças locais ainda não salvas.
6. A API mantém produto, categoria, preços e metadados no PostgreSQL. Os arquivos oficiais ficam no Vercel Blob privado. O frontend lê apenas os dados publicados para home, catálogo e detalhe. Repita uma gravação com segurança e preserve o resultado da atualização já concluída se uma tentativa posterior falhar. [Vercel Blob](https://vercel.com/docs/vercel-blob)

## Sacola e revisão

- Incluir do card usa uma unidade de venda. Incluir do detalhe usa o inteiro positivo selecionado. O mesmo produto é agregado em uma linha pelo seu ID. Diminuir até 1 mantém a linha. Remover tem ação explícita. O contador exibe a soma das quantidades. Limpar esvazia a sacola mediante ação explícita do visitante.
- Uma sacola persistida no navegador guarda apenas IDs e quantidades, com versão do formato e recuperação segura de conteúdo inválido. Revalide tudo antes de revisar, incluindo mudança de preço, unidade e publicação. Informe mudança de condições e permita revisar a quantidade ou retirar o item. Bloqueie a revisão se não for possível confirmar os dados atuais. Itens arquivados ou indisponíveis ficam identificados e fora da mensagem.
- Para preço conhecido, subtotal é preço em centavos multiplicado pela quantidade de venda. Some somente linhas válidas com preço conhecido. Se houver itens sob consulta, marque-os por linha e rotule a soma como parcial. Com todos sob consulta, informe a condição sem insinuar gratuidade.
- A revisão gera uma mensagem com marca, itens, quantidades e unidades de venda, valores conhecidos ou “Sob consulta”, total estimado ou parcial e campos editáveis no WhatsApp para nome, data desejada e observações. O mesmo texto alimenta a cópia e o link de WhatsApp. Use número aprovado em formato internacional, URL codificada e tratamento de erro de cópia. Abrir o WhatsApp mantém o estado da sacola.
- Caso a sacola fique para outra etapa, mantenha o contato direto a partir do produto e preserve as regras de catálogo. A decisão de lançar com sacola ainda depende de homologação.

## Contato e condições comerciais

O formulário oferece nome, assunto e mensagem. Proposta de assuntos iniciais: biscoitos/cookies, bonecas, festas/lembrancinhas e outros. Trate nome como opcional, assunto e mensagem como obrigatórios, com limites explícitos. A expectativa do visitante é que a conversa seja aberta para revisão e envio. Persista apenas o estado transitório necessário à interação. Deixe WhatsApp direto e Instagram acessíveis.

Os prints citam cerca de três dias para biscoitos e cookies, dez dias e pedido mínimo de 20 para festas, bonecas com prazo variável, e entrega e retirada combinadas em Minas Gerais. Esses parâmetros representam a interação proposta e precisam ser confirmados antes de divulgação ou validação automática. Também devem ser aprovados quaisquer produtos, fotos, preços, ingredientes, alegações sobre alimentos, depoimentos e dados de contato usados de forma pública.

## Cenários mínimos de homologação

| Cenário                                                           | Resultado esperado                                                                                                                                         |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Abrir catálogo com categoria pela URL                             | Filtro correto, histórico e resultado navegável em celular e desktop. Categoria indisponível tem estado previsível e caminho de volta para Todos.          |
| Publicar e alterar produto                                        | Nome, preço, unidade, etiqueta, texto e foto atuais aparecem na vitrine sem alteração de código. Alterações de rascunho ficam acessíveis apenas no painel. |
| Arquivar e restaurar                                              | O produto desaparece da grade, detalhe e imagens públicas. Restauração para rascunho permite editar e publicar novamente.                                  |
| Trocar capa com falha de upload                                   | A capa anterior continua disponível. A operadora vê a falha e pode repetir a operação.                                                                     |
| Duas operadoras editarem a mesma ficha                            | A edição baseada em versão antiga recebe aviso de conflito e opção de recarregar o cadastro.                                                               |
| Revisar duas caixas de R$ 58 e um pacote de R$ 46                 | A sacola exibe três unidades de venda e duas linhas. A mensagem tem as unidades corretas e total estimado de R$ 162.                                       |
| Somar linha com preço e linha sob consulta                        | A revisão apresenta soma parcial, identifica a linha pendente e deixa clara a confirmação no WhatsApp.                                                     |
| Valor ou disponibilidade mudou antes da revisão                   | A interface informa a alteração e gera mensagem só com itens válidos após revalidação.                                                                     |
| Visitar painel sem sessão ou solicitar mídia de rascunho pela URL | O painel encaminha ao login. A API rejeita a leitura administrativa e esconde a imagem nas leituras públicas.                                              |
| Encomendar usando apenas teclado                                  | É possível navegar, abrir/fechar o modal, adicionar/ajustar itens e alcançar o WhatsApp. O foco retorna ao controle apropriado.                            |

O [mapa dos prints](prototipo-e-telas.md) detalha a composição de cada tela. O contrato HTTP e o desenho de persistência ficam em `plucia-api/.agents/docs/arquitetura-e-contratos.md`.
