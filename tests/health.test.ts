import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./helpers/app.js";
import { prisma, resetDb } from "./helpers/db.js";

describe("Health endpoints", () => {
  let app: FastifyInstance;

  beforeAll(async () => {
    await resetDb();
    app = await buildApp();
  });

  afterAll(async () => {
    await app.close();
    await prisma.$disconnect();
  });

  it("GET /health retorna ok:true", async () => {
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.ok).toBe(true);
    expect(body.service).toBe("inova-api");
    expect(body.timestamp).toBeTypeOf("string");
  });

  it("GET /health/db responde db:up com banco acessível", async () => {
    const res = await app.inject({ method: "GET", url: "/health/db" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.ok).toBe(true);
    expect(body.db).toBe("up");
  });

  it("GET / retorna identidade da API", async () => {
    const res = await app.inject({ method: "GET", url: "/" });
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.name).toBe("inova-api");
    expect(body.status).toBe("ok");
  });
});
