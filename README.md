# P’Lúcia Artesanatos · Catálogo

Site em português para apresentar biscoitos, cookies e bonecas e facilitar encomendas. As duas proprietárias terão contas individuais para gerenciar categorias, produtos, preços, unidades, descrições, destaques e imagens armazenadas no Vercel Blob. [Instagram da P’Lúcia](https://www.instagram.com/p.lucia.artesanatos/)

A fundação executável contém a entrada React e as ferramentas de desenvolvimento, build e qualidade. As telas de negócio e suas integrações estão especificadas na documentação.

## Stack

A fundação usa React 19, TypeScript estrito, Vite, Vitest, React Testing Library, cobertura V8, ESLint e Prettier. A implementação acrescentará React Router, Tailwind CSS, SCSS e o pacote npm `hans-ui-design-lib`. A API Express fica em `plucia-api`. O deploy futuro será na Vercel.

## Desenvolvimento local

1. Com Node.js 24 e npm 11, execute `npm ci` e `npm run dev` na raiz de `plucia-app`.
2. Abra `http://localhost:5173`. A entrada React serve como teste de montagem. Use `npm start` ou `npm run start:dev` como atalhos para desenvolvimento.
3. O proxy Vite direciona `/api/v1` para `http://localhost:3000`. Ajuste `API_PROXY_TARGET` em `.env.local` conforme `.env.example` se precisar de outra origem.
4. Para validar o build localmente, rode `npm run build` e `npm run preview`. `npm run start:prod` é um atalho para o preview.

## Testes e qualidade

| Comando                 | Finalidade                                                                       |
| ----------------------- | -------------------------------------------------------------------------------- |
| `npm run test`          | Rodar Vitest uma vez                                                             |
| `npm run test:watch`    | Reexecutar testes durante o desenvolvimento                                      |
| `npm run test:coverage` | Medir statements, branches, functions e lines com mínimo de 100% em cada métrica |
| `npm run lint`          | Aplicar ESLint com zero avisos                                                   |
| `npm run lint:fix`      | Corrigir advertências e erros de estilo automaticamente quando o ESLint permitir |
| `npm run format`        | Aplicar Prettier                                                                 |
| `npm run format:check`  | Verificar a formatação com Prettier                                              |
| `npm run typecheck`     | Verificar TypeScript                                                             |
| `npm run build`         | Validar o build de produção                                                      |
| `npm run check`         | Rodar lint, verificação de formato, cobertura, typecheck e build                 |

O relatório HTML está em `coverage/index.html` após rodar a cobertura. A medição atual cobre a fundação. Inclua os fluxos de catálogo, encomenda e administração nas verificações quando essas funcionalidades entrarem no projeto.

## Documentação

- [Plano do site e sequência de implementação](.agents/plans/implementacao.md)
- [Especificação das telas e dos 23 prints](.agents/docs/prototipo-e-telas.md)
- [Regras de catálogo, administração e encomendas](.agents/docs/regras-de-negocio.md)
- [Identidade visual, referências e integração com Hans UI](.agents/docs/identidade-e-design-system.md)
- [Paleta proposta em JSON](.agents/docs/plucia-theme.json)
- [Instruções para agentes](.agents/AGENTS.md)
- A especificação de dados, HTTP, autenticação e mídia fica em `plucia-api/.agents/docs/arquitetura-e-contratos.md`. O contrato executável será publicado em Swagger após a implementação.
