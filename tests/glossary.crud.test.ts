import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./helpers/app.js";
import { prisma, resetDb, seedAdminForTest } from "./helpers/db.js";
import { authHeader, loginAsAdmin } from "./helpers/auth.js";

const validTerm = {
  slug: "novo-termo",
  termo: { pt: "Novo Termo", en: null },
  sigla: "NT",
  categoriaSlug: "tecnica",
  definicaoCurta: { pt: "Resumo curto.", en: null },
  definicaoLonga: { pt: ["P1.", "P2."], en: null },
};

describe("Glossary CRUD", () => {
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
    token = await loginAsAdmin(app);
  });

  describe("POST /admin/glossary", () => {
    it("cria um termo com payload válido", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/admin/glossary",
        headers: authHeader(token),
        payload: validTerm,
      });
      expect(res.statusCode).toBe(201);
      const body = res.json();
      expect(body.item.id).toBeTypeOf("string");
      expect(body.item.slug).toBe("novo-termo");
      expect(body.item.termo).toEqual({ pt: "Novo Termo", en: null });
    });

    it("sem auth → 401", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/admin/glossary",
        payload: validTerm,
      });
      expect(res.statusCode).toBe(401);
    });

    it("retorna 400 se faltar campo obrigatório", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/admin/glossary",
        headers: authHeader(token),
        payload: { slug: "x" },
      });
      expect(res.statusCode).toBe(400);
      expect(res.json().error).toBe("ValidationError");
    });

    it("retorna 400 se slug tiver caractere inválido", async () => {
      const res = await app.inject({
        method: "POST",
        url: "/admin/glossary",
        headers: authHeader(token),
        payload: { ...validTerm, slug: "ABC com espaço" },
      });
      expect(res.statusCode).toBe(400);
    });

    it("retorna 409 quando slug duplicado", async () => {
      await app.inject({
        method: "POST",
        url: "/admin/glossary",
        headers: authHeader(token),
        payload: validTerm,
      });
      const res = await app.inject({
        method: "POST",
        url: "/admin/glossary",
        headers: authHeader(token),
        payload: validTerm,
      });
      expect(res.statusCode).toBe(409);
      expect(res.json().error).toBe("Slug já existe");
    });
  });

  describe("GET /admin/glossary/:id", () => {
    it("retorna o termo pelo id", async () => {
      const created = await app
        .inject({
          method: "POST",
          url: "/admin/glossary",
          headers: authHeader(token),
          payload: validTerm,
        })
        .then((r) => r.json().item);

      const res = await app.inject({
        method: "GET",
        url: `/admin/glossary/${created.id}`,
        headers: authHeader(token),
      });
      expect(res.statusCode).toBe(200);
      expect(res.json().item.slug).toBe("novo-termo");
    });

    it("retorna 404 se id inexistente", async () => {
      const res = await app.inject({
        method: "GET",
        url: "/admin/glossary/00000000-0000-0000-0000-000000000000",
        headers: authHeader(token),
      });
      expect(res.statusCode).toBe(404);
    });
  });

  describe("PUT /admin/glossary/:id", () => {
    it("atualiza apenas campos enviados", async () => {
      const created = await app
        .inject({
          method: "POST",
          url: "/admin/glossary",
          headers: authHeader(token),
          payload: validTerm,
        })
        .then((r) => r.json().item);

      const res = await app.inject({
        method: "PUT",
        url: `/admin/glossary/${created.id}`,
        headers: authHeader(token),
        payload: { termo: { pt: "Termo Editado", en: null } },
      });
      expect(res.statusCode).toBe(200);
      expect(res.json().item.termo).toEqual({ pt: "Termo Editado", en: null });
      // outros campos preservados
      expect(res.json().item.slug).toBe("novo-termo");
    });

    it("retorna 404 se id inexistente", async () => {
      const res = await app.inject({
        method: "PUT",
        url: "/admin/glossary/00000000-0000-0000-0000-000000000000",
        headers: authHeader(token),
        payload: { termo: { pt: "x", en: null } },
      });
      expect(res.statusCode).toBe(404);
    });

    it("retorna 409 se tentar atualizar slug para um já existente", async () => {
      const a = await app
        .inject({
          method: "POST",
          url: "/admin/glossary",
          headers: authHeader(token),
          payload: validTerm,
        })
        .then((r) => r.json().item);
      await app.inject({
        method: "POST",
        url: "/admin/glossary",
        headers: authHeader(token),
        payload: { ...validTerm, slug: "outro" },
      });

      const res = await app.inject({
        method: "PUT",
        url: `/admin/glossary/${a.id}`,
        headers: authHeader(token),
        payload: { slug: "outro" },
      });
      expect(res.statusCode).toBe(409);
    });
  });

  describe("DELETE /admin/glossary/:id", () => {
    it("deleta o termo (204) e ele some da listagem", async () => {
      const created = await app
        .inject({
          method: "POST",
          url: "/admin/glossary",
          headers: authHeader(token),
          payload: validTerm,
        })
        .then((r) => r.json().item);

      const delRes = await app.inject({
        method: "DELETE",
        url: `/admin/glossary/${created.id}`,
        headers: authHeader(token),
      });
      expect(delRes.statusCode).toBe(204);

      const listRes = await app.inject({
        method: "GET",
        url: "/admin/glossary",
        headers: authHeader(token),
      });
      expect(listRes.json().total).toBe(0);
    });

    it("retorna 404 se id inexistente", async () => {
      const res = await app.inject({
        method: "DELETE",
        url: "/admin/glossary/00000000-0000-0000-0000-000000000000",
        headers: authHeader(token),
      });
      expect(res.statusCode).toBe(404);
    });
  });

  describe("Fluxo CRUD completo", () => {
    it("create → list → update → list → delete → list = 0", async () => {
      const created = await app
        .inject({
          method: "POST",
          url: "/admin/glossary",
          headers: authHeader(token),
          payload: validTerm,
        })
        .then((r) => r.json().item);

      let list = await app
        .inject({
          method: "GET",
          url: "/admin/glossary",
          headers: authHeader(token),
        })
        .then((r) => r.json());
      expect(list.total).toBe(1);

      await app.inject({
        method: "PUT",
        url: `/admin/glossary/${created.id}`,
        headers: authHeader(token),
        payload: { published: false },
      });

      list = await app
        .inject({
          method: "GET",
          url: "/admin/glossary",
          headers: authHeader(token),
        })
        .then((r) => r.json());
      expect(list.total).toBe(1);
      expect(list.items[0].published).toBe(false);

      await app.inject({
        method: "DELETE",
        url: `/admin/glossary/${created.id}`,
        headers: authHeader(token),
      });

      list = await app
        .inject({
          method: "GET",
          url: "/admin/glossary",
          headers: authHeader(token),
        })
        .then((r) => r.json());
      expect(list.total).toBe(0);
    });
  });
});
