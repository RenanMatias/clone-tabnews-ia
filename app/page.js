import { Suspense } from "react";
import ConfettiOnLoad from "./components/ConfettiOnLoad";

export const dynamic = "force-dynamic";

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      { cache: "no-store", signal: AbortSignal.timeout(5000) },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalContents() {
  const totalContents = await getTotalContents();

  return totalContents !== null ? (
    <>
      <strong>{totalContents.toLocaleString("pt-BR")}</strong> conteúdos
      publicados no TabNews
    </>
  ) : (
    "Não foi possível carregar o total de conteúdos publicados."
  );
}

export default function Home() {
  throw new Error("Home quebrada de propósito para testar o CI");

  return (
    <main
      style={{
        minHeight: "100vh",
        margin: 0,
        padding: "2rem",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "1.5rem",
        textAlign: "center",
        fontFamily: "sans-serif",
      }}
    >
      <ConfettiOnLoad />

      <h1 style={{ margin: 0, fontSize: "3rem" }}>🚧 Em Construção</h1>

      <p style={{ margin: 0, maxWidth: "40rem", fontSize: "1.5rem" }}>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>

      <p style={{ margin: 0, fontSize: "1.25rem" }}>
        <Suspense fallback="Carregando total de conteúdos...">
          <TotalContents />
        </Suspense>
      </p>

      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
