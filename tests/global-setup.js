import { spawn } from "node:child_process";
import { Client } from "pg";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;
const STARTUP_TIMEOUT_MS = 30_000;

async function waitForDatabase() {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    const client = new Client({
      host: process.env.POSTGRES_HOST,
      port: Number(process.env.POSTGRES_PORT),
      user: process.env.POSTGRES_USER,
      password: process.env.POSTGRES_PASSWORD,
      database: process.env.POSTGRES_DB,
    });

    try {
      await client.connect();
      await client.end();
      return;
    } catch {
      await client.end().catch(() => {});
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(
    `O banco de dados não aceitou conexões em ${STARTUP_TIMEOUT_MS} ms.`,
  );
}

async function waitForServer(server) {
  const deadline = Date.now() + STARTUP_TIMEOUT_MS;

  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(
        `O servidor encerrou antes de ficar pronto (código ${server.exitCode}).`,
      );
    }

    try {
      await fetch(BASE_URL);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 250));
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT_MS} ms.`);
}

function stopServer(server) {
  if (server.exitCode !== null) return Promise.resolve();

  return new Promise((resolve) => {
    server.once("exit", resolve);
    // Encerra o grupo de processos inteiro (o `next start` e seus filhos).
    process.kill(-server.pid, "SIGTERM");
  });
}

export default async function setup({ provide }) {
  // O `next start` roda em modo de produção e não lê o `.env.development`.
  // Carregando aqui, o servidor herda as variáveis e acessa o banco local.
  process.loadEnvFile(".env.development");

  await waitForDatabase();

  const server = spawn("npx", ["next", "start", "--port", String(PORT)], {
    detached: true,
    stdio: ["ignore", "ignore", "inherit"],
  });

  try {
    await waitForServer(server);
  } catch (error) {
    await stopServer(server);
    throw error;
  }

  provide("baseUrl", BASE_URL);

  return () => stopServer(server);
}
