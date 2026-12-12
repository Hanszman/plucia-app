# AGENTS.md · plucia-app

Use o [mapa dos 23 prints](docs/prototipo-e-telas.md) e as [regras de negócio](docs/regras-de-negocio.md) antes de implementar telas, alterar campos ou interpretar dados de exemplo. Todo o catálogo é administrável, incluindo categorias, preços, unidades, descrições, disponibilidade editorial e imagens. As fotos oficiais são armazenadas no Vercel Blob pela API.

## Contexto e pontos de entrada

A P’Lúcia Artesanatos é um ateliê familiar de biscoitos, cookies e bonecas. O site e o painel serão em pt-BR. O frontend consome `plucia-api` por `/api/v1`. O trabalho inicial entrega documentação. Consulte o [plano](plans/implementacao.md), o [guia visual](docs/identidade-e-design-system.md), a [paleta](docs/plucia-theme.json) e o [README](../README.md).

## Frontend

- Use React 19, TypeScript, Vite, React Router, Tailwind CSS e SCSS. Organize por responsabilidade em `src/app` (shell e roteamento), `src/features` (catálogo, sacola e admin), `src/shared` (composição compartilhada) e `src/theme`.
- Componentes React cuidam da composição, acessibilidade e interação. Coloque tipos compartilhados da feature em `*.types.ts` quando fizer sentido. Extraia funções puras para regras como cálculo de itens e geração de mensagens. Coloque os testes ao lado do código em `*.test.ts(x)`.
- Importe o CSS público da Hans UI uma vez e aplique `setHansTheme` na entrada. Use o pacote npm e as APIs públicas. Prefira primitivas Hans UI para formulários, botões, feedback e modais. Componentes de domínio compõem essas primitivas e elementos HTML semânticos.
- Centralize a comunicação HTTP e o tratamento de erros. Valide a sessão em `GET /api/v1/admin/session` ao entrar no admin e ao restaurar a página. A API é responsável por autorizar cada operação. Cookies de sessão são gerenciados pelo servidor.
- Fotos de demonstração pertencem ao ambiente de desenvolvimento ou preview. O painel permite cadastrar, substituir, ordenar e remover imagens. Use texto alternativo quando a imagem transmitir informação.
- Teste navegação, carregamento, erro, dados vazios, modais com teclado, valores em BRL e erros de sessão. Use Vitest, React Testing Library, JSDOM e V8, aproveitando a organização aplicada na Hans UI.

## Qualidade e colaboração

- Aplique Clean Code, SOLID, SRP, DRY, KISS e YAGNI. Priorize nomes de domínio, módulos pequenos, contratos explícitos e composição. Introduza abstrações quando houver uso concreto.
- Mantenha TypeScript estrito e testes próximos ao código. Métricas obrigatórias de cobertura: exatamente 100% de statements, branches, functions e lines. Inclua arquivos executáveis desde o primeiro teste. Exclusões justificadas são para artefatos gerados, declarações sem execução e configurações sem lógica do domínio.
- Após a última alteração de código, execute `npm run check`, que reúne lint com zero avisos, Prettier, typecheck, cobertura e build. Inspecione as quatro métricas do relatório. Nas mudanças de integração, rode também os fluxos afetados entre os dois repositórios.
- Atualize testes, documentação e README quando mudar comportamento, scripts, configuração ou contratos. Mantenha os comandos documentados alinhados ao `package.json` após o bootstrap.
- Preserve os repositórios Hans como referência de leitura. Faça commits, pushes e deploys mediante autorização explícita. Trate credenciais, dados administrativos e arquivos de mídia privados como dados do ambiente.
