# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido para o [curso.dev](https://curso.dev), construído com o auxílio de agentes de IA.

O TabNews é uma comunidade brasileira de tecnologia onde as pessoas publicam conteúdos e comentários, e os melhores ganham destaque pelos votos dos usuários.

## Stack

- **Node.js 26**, fixado no `engines` do `package.json` (o CI lê a versão de lá) e no `.nvmrc`
- **Next.js 16** usando o App Router (pasta `app/`)
- **React 19**
- JavaScript (sem TypeScript)
- **PostgreSQL 19** rodando no Docker, acessado pelo driver `pg` (`infra/database.js`)

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: inicia o servidor de produção
- `npm run services:up`: sobe o Postgres local no Docker (`infra/compose.yaml`), com as credenciais do `.env.development`
- `npm run services:stop`: para o container do Postgres, mantendo os dados
- `npm run services:down`: remove o container do Postgres
- `npm test`: sobe o Postgres, gera o build, sobe o servidor de produção na porta 3100 (com as variáveis do `.env.development`), roda os testes do Vitest (`tests/`) e desliga o servidor no fim
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica se os arquivos estão formatados com o Prettier

## Convenções

- A interface e o conteúdo do projeto são em português (pt-BR).
- Lint com **ESLint** (flat config em `eslint.config.mjs`), usando as regras recomendadas do JavaScript (`@eslint/js`), `eslint-config-next/core-web-vitals`, as regras recomendadas do `@vitest/eslint-plugin` (só nos arquivos `tests/**/*.test.js`) e `eslint-config-prettier` para desativar regras que conflitam com o Prettier.
- Formatação com **Prettier** usando a configuração padrão (`.prettierrc`). Arquivos ignorados ficam em `.prettierignore`.
- Hook de **pre-commit** com **Husky** (`.husky/pre-commit`) que roda o **lint-staged** (configurado em `package.json`): nos arquivos em stage, o ESLint roda com `--max-warnings=0` (erros e avisos bloqueiam o commit) e o Prettier formata automaticamente. O hook é instalado pelo script `prepare` ao rodar `npm install`.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check`.

## Testes

- **Toda rota precisa de um teste E2E** em `tests/integration/`, espelhando o caminho da rota (por exemplo, `GET /api/v1/status` fica em `tests/integration/api/v1/status/get.test.js`).
- O teste E2E faz requisições HTTP de verdade ao servidor que sobe no `tests/global-setup.js` (use `inject("baseUrl")`) e, quando a rota usa o banco, acessa o Postgres de verdade. Não use mocks do servidor nem do banco: o ESLint bloqueia os métodos do `vi` que criam mocks, spies ou stubs (`vi.mock`, `vi.fn`, `vi.spyOn`, `vi.stubGlobal` etc.).
- Todo teste precisa executar pelo menos um `expect`: o Vitest roda com `expect.requireAssertions` e falha o teste que termina sem nenhuma asserção (por exemplo, um `expect` que nunca é executado).
- Uma rota só está pronta quando o teste dela passa no `npm test`.

## Fluxo de trabalho com Git

Siga o **GitHub Flow**: a `main` fica sempre estável e não recebe commits diretos. Toda alteração é feita em uma branch própria e entra na `main` por um Pull Request.

1. Crie a branch sempre a partir da `main` atualizada, com um nome curto e descritivo (por exemplo, `feat/status-route`):

   ```sh
   git switch main
   git pull
   git switch -c <branch>
   ```

2. Faça os commits na branch, envie a branch para o GitHub (`git push -u origin <branch>`) e abra um Pull Request para a `main`.

3. Só faça o merge depois que o CI passar.

4. Depois do merge, apague a branch local e a remota:

   ```sh
   git switch main
   git pull
   git branch -d <branch>
   git push origin --delete <branch>
   ```
