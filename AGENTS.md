# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido para o [curso.dev](https://curso.dev), construído com o auxílio de agentes de IA.

O TabNews é uma comunidade brasileira de tecnologia onde as pessoas publicam conteúdos e comentários, e os melhores ganham destaque pelos votos dos usuários.

## Stack

- **Next.js 16** usando o App Router (pasta `app/`)
- **React 19**
- JavaScript (sem TypeScript)

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm run start`: inicia o servidor de produção
- `npm test`: gera o build, sobe o servidor de produção na porta 3100, roda os testes do Vitest (`tests/`) e desliga o servidor no fim
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica se os arquivos estão formatados com o Prettier

## Convenções

- A interface e o conteúdo do projeto são em português (pt-BR).
- Lint com **ESLint** (flat config em `eslint.config.mjs`), usando `eslint-config-next/core-web-vitals` e `eslint-config-prettier` para desativar regras que conflitam com o Prettier.
- Formatação com **Prettier** usando a configuração padrão (`.prettierrc`). Arquivos ignorados ficam em `.prettierignore`.
- Hook de **pre-commit** com **Husky** (`.husky/pre-commit`) que roda o **lint-staged** (configurado em `package.json`): nos arquivos em stage, o ESLint roda com `--max-warnings=0` (erros e avisos bloqueiam o commit) e o Prettier formata automaticamente. O hook é instalado pelo script `prepare` ao rodar `npm install`.
- Antes de concluir uma alteração, rode `npm run lint` e `npm run format:check`.
