// Endpoints públicos consumidos pelo site institucional.
// Sem JWT. Sempre filtra published: true.

import type { FastifyInstance } from "fastify";
import { prisma } from "../../lib/prisma.js";

export async function publicRoutes(fastify: FastifyInstance) {
  // === ARTIGOS ===
  fastify.get("/public/articles", async () => {
    const items = await prisma.article.findMany({
      where: { published: true },
      orderBy: [{ destaque: "desc" }, { publicadoEm: "desc" }],
    });
    return { items };
  });

  fastify.get("/public/articles/:slug", async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const item = await prisma.article.findFirst({
      where: { slug, published: true },
    });
    if (!item) return reply.code(404).send({ error: "Artigo não encontrado" });
    return { item };
  });

  fastify.get("/public/articles/:slug/related", async (request) => {
    const { slug } = request.params as { slug: string };
    const q = request.query as { limit?: string };
    const limit = Number(q.limit ?? 3);

    const current = await prisma.article.findFirst({
      where: { slug, published: true },
    });
    if (!current) return { items: [] };

    const items = await prisma.article.findMany({
      where: {
        published: true,
        slug: { not: slug },
        categoriaSlug: current.categoriaSlug,
      },
      orderBy: { publicadoEm: "desc" },
      take: limit,
    });
    return { items };
  });

  // === CASES ===
  fastify.get("/public/cases", async () => {
    const items = await prisma.case.findMany({
      where: { published: true },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    return { items };
  });

  fastify.get("/public/cases/:slug", async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const item = await prisma.case.findFirst({
      where: { slug, published: true },
    });
    if (!item) return reply.code(404).send({ error: "Case não encontrado" });
    return { item };
  });

  fastify.get("/public/cases/:slug/related", async (request) => {
    const { slug } = request.params as { slug: string };
    const q = request.query as { limit?: string };
    const limit = Number(q.limit ?? 3);

    const current = await prisma.case.findFirst({
      where: { slug, published: true },
    });
    if (!current) return { items: [] };

    const items = await prisma.case.findMany({
      where: {
        published: true,
        slug: { not: slug },
        setorSlug: current.setorSlug,
      },
      orderBy: { displayOrder: "asc" },
      take: limit,
    });
    return { items };
  });

  // === GLOSSÁRIO ===
  fastify.get("/public/glossary", async () => {
    const items = await prisma.glossaryTerm.findMany({
      where: { published: true },
      orderBy: { slug: "asc" },
    });
    return { items };
  });

  fastify.get("/public/glossary/:slug", async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const item = await prisma.glossaryTerm.findFirst({
      where: { slug, published: true },
    });
    if (!item) return reply.code(404).send({ error: "Termo não encontrado" });
    return { item };
  });

  // === SETORES ===
  fastify.get("/public/sectors", async () => {
    const items = await prisma.sector.findMany({
      where: { published: true },
      orderBy: { displayOrder: "asc" },
    });
    return { items };
  });

  fastify.get("/public/sectors/:slug", async (request, reply) => {
    const { slug } = request.params as { slug: string };
    const item = await prisma.sector.findFirst({
      where: { slug, published: true },
    });
    if (!item) return reply.code(404).send({ error: "Setor não encontrado" });

    // Cases do setor (mesmo setorSlug)
    const cases = await prisma.case.findMany({
      where: { published: true, setorSlug: item.slug },
      orderBy: { displayOrder: "asc" },
    });

    return { item, cases };
  });

  // === CONTEÚDO FIXO ===
  fastify.get("/public/settings/:key", async (request, reply) => {
    const { key } = request.params as { key: string };
    const item = await prisma.siteSetting.findUnique({ where: { key } });
    if (!item) return reply.code(404).send({ error: "Setting não encontrada" });
    return { item };
  });

  fastify.get("/public/seo", async (request) => {
    const q = request.query as { route?: string };
    if (q.route) {
      const item = await prisma.pageMetadata.findUnique({ where: { route: q.route } });
      return { item };
    }
    const items = await prisma.pageMetadata.findMany({ orderBy: { route: "asc" } });
    return { items };
  });
}
