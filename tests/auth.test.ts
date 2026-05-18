import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./helpers/app.js";
import { prisma, resetDb, seedAdminForTest } from "./helpers/db.js";
import { authHeader, loginAsAdmin } from "./helpers/auth.js";

describe("Auth", () => {
  let app: FastifyInstance;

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
  });

  describe("POST /auth/login", () => {
    it("autentica com credenciais corretas e retorna JWT + user", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/auth/login",
        payload: { email: "admin@inova.com", password: "inova123" },
      });
      expect(res.statusCode).toBe(200);
      const body = res.json();
      expect(body.token).toBeTypeOf("string");
      expect(body.token.length).toBeGreaterThan(50);
      expect(body.user.email).toBe("admin@inova.com");
      expect(body.user.role).toBe("admin");
      expect(body.user).not.toHaveProperty("passwordHash");
    });

    it("retorna 401 + erro genérico com senha errada", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/auth/login",
        payload: { email: "admin@inova.com", password: "errada" },
      });
      expect(res.statusCode).toBe(401);
      expect(res.json().error).toBe("Credenciais inválidas");
    });

    it("retorna 401 + erro genérico com email inexistente (não vaza info)", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/auth/login",
        payload: { email: "fantasma@inova.com", password: "inova123" },
      });
      expect(res.statusCode).toBe(401);
      expect(res.json().error).toBe("Credenciais inválidas");
    });

    it("retorna 400 com erros de validação Zod quando faltam campos", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/auth/login",
        payload: { email: "not-an-email" },
      });
      expect(res.statusCode).toBe(400);
      const body = res.json();
      expect(body.error).toBe("ValidationError");
      expect(body.details).toBeDefined();
    });
  });

  describe("GET /admin/me", () => {
    it("sem token → 401", async () => {
      const res = await app.inject({ method: "GET", url: "/admin/me" });
      expect(res.statusCode).toBe(401);
    });

    it("com token inválido → 401", async () => {
      const res = await app.inject({
        method: "GET",
        url: "/admin/me",
        headers: authHeader("token.invalido.aqui"),
      });
      expect(res.statusCode).toBe(401);
    });

    it("com token válido → user info", async () => {
      const token = await loginAsAdmin(app);
      const res = await app.inject({
        method: "GET",
        url: "/admin/me",
        headers: authHeader(token),
      });
      expect(res.statusCode).toBe(200);
      const body = res.json();
      expect(body.user.email).toBe("admin@inova.com");
      expect(body.user.role).toBe("admin");
    });
  });

  describe("POST /admin/change-password", () => {
    it("sem token → 401", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/admin/change-password",
        payload: { currentPassword: "inova123", newPassword: "novaSenha456" },
      });
      expect(res.statusCode).toBe(401);
    });

    it("com senha atual errada → 401", async () => {
      const token = await loginAsAdmin(app);
      const res = await app.inject({
        method: "POST",
        url: "/admin/change-password",
        headers: authHeader(token),
        payload: { currentPassword: "errada", newPassword: "novaSenha456" },
      });
      expect(res.statusCode).toBe(401);
    });

    it("troca a senha com sucesso e permite login com a nova", async () => {
      const token = await loginAsAdmin(app);
      const res = await app.inject({
        method: "POST",
        url: "/admin/change-password",
        headers: authHeader(token),
        payload: { currentPassword: "inova123", newPassword: "novaSenha456" },
      });
      expect(res.statusCode).toBe(200);
      expect(res.json()).toEqual({ ok: true });

      // confere que a senha nova funciona
      const novoLogin = await app.inject({
        method: "POST",
        url: "/auth/login",
        payload: { email: "admin@inova.com", password: "novaSenha456" },
      });
      expect(novoLogin.statusCode).toBe(200);

      // confere que a senha antiga não funciona mais
      const antigoLogin = await app.inject({
        method: "POST",
        url: "/auth/login",
        payload: { email: "admin@inova.com", password: "inova123" },
      });
      expect(antigoLogin.statusCode).toBe(401);
    });
  });

  describe("POST /auth/logout", () => {
    it("retorna 204 (logout stateless)", async () => {
      const res = await app.inject({ method: "POST", url: "/auth/logout" });
      expect(res.statusCode).toBe(204);
    });
  });
});
