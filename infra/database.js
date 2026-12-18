import { Client } from "pg";

function getClientConfig() {
  // Bancos na nuvem, como o Neon no Preview da Vercel, chegam como uma URL
  // única e exigem SSL. O certificado do servidor é verificado; um `sslmode`
  // na própria URL tem precedência sobre o `ssl` definido aqui.
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

async function query(queryObject) {
  const client = new Client(getClientConfig());

  await client.connect();

  try {
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
