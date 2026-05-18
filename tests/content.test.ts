import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./helpers/app.js";
import { prisma, resetDb, seedAdminForTest } from "./helpers/db.js";
import { authHeader, loginAsAdmin } from "./helpers/auth.js";
import { seedMinimalContent } from "./helpers/seed.js";

describe("Content GETs (read-only)", () => {
  let app: FastifyInstance;
  let token: string;

  beforeAll(async () => {
    app = await buildApp();
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  beforeEach(async () => {
    await resetDb();
    await seedAdminForTest();
    await seedMinimalContent();
    token = await loginAsAdmin(app);
  });

  it("GET /admin/cases sem token → 401", async () => {
    const res = await app.inject({ method: "GET", url: "/admin/cases" });
    expect(res.statusCode).toBe(401);
  });

  it("GET /admin/cases retorna lista com items + total", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/cases",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.items).toBeInstanceOf(Array);
    expect(body.total).toBe(1);
    expect(body.items[0].slug).toBe("case-test-1");
  });

  it("GET /admin/articles retorna lista (vazia neste seed)", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/articles",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().items).toBeInstanceOf(Array);
  });

  it("GET /admin/glossary retorna 2 termos", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/glossary",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.total).toBe(2);
    expect(body.items.map((i: { slug: string }) => i.slug).sort()).toEqual([
      "iso-4406-test",
      "mtbf-test",
    ]);
  });

  it("GET /admin/sectors retorna 1 setor", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/sectors",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().total).toBe(1);
  });

  it("GET /admin/materials retorna 0 (sem materiais no seed)", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/materials",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().total).toBe(0);
  });

  it("GET /admin/leads retorna 0 (sem leads no seed)", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/leads",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().total).toBe(0);
  });

  it("GET /admin/settings lista (1 hero no seed)", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/settings",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().items).toHaveLength(1);
    expect(res.json().items[0].key).toBe("hero");
  });

  it("GET /admin/settings/:key retorna o item", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/settings/hero",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().item.key).toBe("hero");
  });

  it("GET /admin/settings/:key inexistente → 404", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/settings/inexistente",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(404);
  });

  it("GET /admin/seo retorna 1 rota", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/seo",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().items).toHaveLength(1);
    expect(res.json().items[0].route).toBe("/");
  });

  it("GET /admin/calculator/config retorna config seedada", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/calculator/config",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    expect(res.json().config.id).toBe("default");
  });

  it("GET /admin/analytics/overview retorna contadores zerados", async () => {
    const res = await app.inject({
      method: "GET",
      url: "/admin/analytics/overview",
      headers: authHeader(token),
    });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.pageViews).toBe(0);
    expect(body.events).toBe(0);
    expect(body.leads).toBe(0);
  });
});
