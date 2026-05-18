// Endpoints GET para o admin listar todo o conteúdo.
// Tudo aqui exige JWT. CRUDs completos (PUT/POST/DELETE) entram em fases posteriores.

import type { FastifyInstance } from "fastify";
import { prisma } from "../../lib/prisma.js";

export async function contentRoutes(fastify: FastifyInstance) {
  const guard = { preHandler: [fastify.authenticate] };

  // === COLEÇÕES ===
  fastify.get("/admin/cases", guard, async () => {
    const items = await prisma.case.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
    });
    return { items, total: items.length };
  });

  fastify.get("/admin/articles", guard, async () => {
    const items = await prisma.article.findMany({
      orderBy: [{ destaque: "desc" }, { publicadoEm: "desc" }],
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        categoriaSlug: true,
        tags: true,
        autorNome: true,
        publicadoEm: true,
        tempoLeituraMin: true,
        destaque: true,
        published: true,
        heroImageUrl: true,
      },
    });
    return { items, total: items.length };
  });

  fastify.get("/admin/glossary", guard, async () => {
    const items = await prisma.glossaryTerm.findMany({
      orderBy: { slug: "asc" },
    });
    return { items, total: items.length };
  });

  fastify.get("/admin/sectors", guard, async () => {
    const items = await prisma.sector.findMany({
      orderBy: { displayOrder: "asc" },
    });
    return { items, total: items.length };
  });

  fastify.get("/admin/materials", guard, async () => {
    const items = await prisma.material.findMany({
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    });
    return { items, total: items.length };
  });

  // === LEADS ===
  fastify.get("/admin/leads", guard, async (request) => {
    const q = request.query as { status?: string; search?: string };
    const where: Record<string, unknown> = {};
    if (q.status) where.status = q.status;
    if (q.search) {
      where.OR = [
        { nome: { contains: q.search, mode: "insensitive" } },
        { email: { contains: q.search, mode: "insensitive" } },
        { empresa: { contains: q.search, mode: "insensitive" } },
      ];
    }
    const items = await prisma.calculatorLead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: 100,
    });
    return { items, total: items.length };
  });

  // === CONTEÚDO FIXO (site_settings + page_metadata) ===
  fastify.get("/admin/settings", guard, async () => {
    const items = await prisma.siteSetting.findMany({ orderBy: { key: "asc" } });
    return { items };
  });

  fastify.get("/admin/settings/:key", guard, async (request, reply) => {
    const { key } = request.params as { key: string };
    const item = await prisma.siteSetting.findUnique({ where: { key } });
    if (!item) return reply.code(404).send({ error: "Setting não encontrado" });
    return { item };
  });

  fastify.get("/admin/seo", guard, async () => {
    const items = await prisma.pageMetadata.findMany({ orderBy: { route: "asc" } });
    return { items };
  });

  // === CALCULADORA ===
  fastify.get("/admin/calculator/config", guard, async () => {
    const config = await prisma.calculatorConfig.findUnique({
      where: { id: "default" },
    });
    return { config };
  });

  // === ANALYTICS (placeholder, real implementation = Fase 5) ===
  fastify.get("/admin/analytics/overview", guard, async () => {
    const [pageViews, events, leads] = await Promise.all([
      prisma.pageView.count(),
      prisma.trackEvent.count(),
      prisma.calculatorLead.count(),
    ]);
    return {
      pageViews,
      events,
      leads,
      note: "Tracking real entra na Fase 5. Por enquanto, contadores apenas.",
    };
  });
}
