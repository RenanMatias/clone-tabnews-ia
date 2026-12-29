import { describe, expect, inject, test, vi } from "vitest";

vi.mock("../../../../../infra/database.js");

const baseUrl = inject("baseUrl");

describe("GET /api/v1/status", () => {
  test("retorna 200 com a data atual e o estado do banco de dados", async () => {
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const body = await response.json();

    expect(response.status).toBe(200);

    const parsedUpdatedAt = new Date(body.updated_at).toISOString();
    expect(body.updated_at).toBe(parsedUpdatedAt);
    expect(Math.abs(Date.now() - Date.parse(body.updated_at))).toBeLessThan(
      60_000,
    );

    expect(body.dependencies.database).toEqual({
      version: "19.0",
      max_connections: expect.any(Number),
      opened_connections: 1,
    });
    expect(body.dependencies.database.max_connections).toBeGreaterThan(0);
  });

  test("tem um expect que nunca é executado", () => {
    const items = [];

    items.forEach((item) => {
      expect(item).toBeDefined();
    });
  });
});
