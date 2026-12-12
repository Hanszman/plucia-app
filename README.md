# P’Lúcia Artesanatos · Catálogo

Site em português para apresentar os biscoitos, cookies e bonecas artesanais da P’Lúcia e facilitar encomendas. As duas proprietárias terão contas individuais para publicar produtos e gerenciar as fotos oficiais pelo painel administrativo. [Instagram da P’Lúcia](https://www.instagram.com/p.lucia.artesanatos/)

Este repositório está na etapa de planejamento. Os comandos, rotas e arquivos de configuração abaixo descrevem o projeto após a preparação do frontend.

## Stack

React 19, TypeScript em modo estrito, Vite, React Router, Tailwind CSS, SCSS e o pacote npm `hans-ui-design-lib`. Testes com Vitest, React Testing Library e cobertura V8. ESLint e Prettier fazem parte da validação. A API Express com Prisma e PostgreSQL fica no repositório irmão `plucia-api`. Os dois projetos serão publicados na Vercel posteriormente.

## Desenvolvimento local previsto

1. Instale Node.js 24 LTS e npm 11 como base proposta. Use as versões fixadas no repositório após o bootstrap.
2. Clone `plucia-app` e `plucia-api` como pastas irmãs. Configure e inicie a API em `http://localhost:3000` seguindo o README de `plucia-api`.
3. Execute `npm ci` na raiz do frontend após o versionamento do lockfile. Copie `.env.example` para `.env.local` se precisar ajustar o destino do proxy local `API_PROXY_TARGET`. O cliente consome `/api/v1` por padrão. Variáveis expostas com prefixo `VITE_` devem conter apenas configuração pública.
4. Execute `npm run dev` e abra `http://localhost:5173`. Para verificar o build estático local, rode `npm run build` e `npm run preview`. Para integrar a API durante o preview local, configure o proxy de preview conforme o scaffold.

## Testes e qualidade

| Comando previsto        | Finalidade                                                                       |
| ----------------------- | -------------------------------------------------------------------------------- |
| `npm run test`          | Rodar Vitest uma vez                                                             |
| `npm run test:watch`    | Reexecutar testes durante o desenvolvimento                                      |
| `npm run test:coverage` | Medir statements, branches, functions e lines com mínimo de 100% em cada métrica |
| `npm run lint`          | Aplicar ESLint com zero avisos                                                   |
| `npm run format:check`  | Verificar a formatação com Prettier                                              |
| `npm run typecheck`     | Verificar TypeScript                                                             |
| `npm run build`         | Validar o build de produção                                                      |

O relatório HTML de cobertura ficará em `coverage/index.html`. Execute as verificações depois da última mudança e valide em navegador os fluxos integrados de catálogo, encomenda e administração.

## Documentação

- [Plano do site e sequência de implementação](.agents/plans/implementacao.md)
- [Identidade visual, referências e integração com Hans UI](.agents/docs/identidade-e-design-system.md)
- [Paleta proposta em JSON](.agents/docs/plucia-theme.json)
- [Instruções para agentes](.agents/AGENTS.md)
- A especificação de dados, HTTP, autenticação e mídia fica em `plucia-api/.agents/docs/arquitetura-e-contratos.md`. O contrato executável será publicado em Swagger após a implementação.
