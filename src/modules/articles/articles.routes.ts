import type { FastifyInstance } from "fastify";
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";
import { createArticleSchema, updateArticleSchema } from "./articles.schemas.js";

export async function articlesAdminRoutes(fastify: FastifyInstance) {
  const guard = { preHandler: [fastify.authenticate] };

  // GET /admin/articles/:id
  fastify.get("/admin/articles/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await prisma.article.findUnique({ where: { id } });
    if (!item) return reply.code(404).send({ error: "Artigo não encontrado" });
    return { item };
  });

  // POST /admin/articles
  fastify.post("/admin/articles", guard, async (request, reply) => {
    const parsed = createArticleSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    try {
      const item = await prisma.article.create({
        data: {
          slug: parsed.data.slug,
          title: parsed.data.title,
          excerpt: parsed.data.excerpt,
          categoriaSlug: parsed.data.categoriaSlug,
          tags: parsed.data.tags ?? [],
          autorNome: parsed.data.autorNome,
          autorCargo: parsed.data.autorCargo,
          publicadoEm: new Date(parsed.data.publicadoEm),
          tempoLeituraMin: parsed.data.tempoLeituraMin,
          heroImageUrl: parsed.data.heroImageUrl ?? null,
          heroImageAlt: parsed.data.heroImageAlt ?? undefined,
          destaque: parsed.data.destaque ?? false,
          content: parsed.data.content ?? [],
          ctaContextual: parsed.data.ctaContextual ?? undefined,
          seoTitle: parsed.data.seoTitle ?? undefined,
          seoDescription: parsed.data.seoDescription ?? undefined,
          ogImageUrl: parsed.data.ogImageUrl ?? null,
          published: parsed.data.published ?? true,
        },
      });
      return reply.code(201).send({ item });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2002"
      ) {
        return reply.code(409).send({ error: "Slug já existe" });
      }
      throw err;
    }
  });

  // PUT /admin/articles/:id
  fastify.put("/admin/articles/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const parsed = updateArticleSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const d = parsed.data;
    try {
      const item = await prisma.article.update({
        where: { id },
        data: {
          ...(d.slug !== undefined && { slug: d.slug }),
          ...(d.title !== undefined && { title: d.title }),
          ...(d.excerpt !== undefined && { excerpt: d.excerpt }),
          ...(d.categoriaSlug !== undefined && { categoriaSlug: d.categoriaSlug }),
          ...(d.tags !== undefined && { tags: d.tags }),
          ...(d.autorNome !== undefined && { autorNome: d.autorNome }),
          ...(d.autorCargo !== undefined && { autorCargo: d.autorCargo }),
          ...(d.publicadoEm !== undefined && { publicadoEm: new Date(d.publicadoEm) }),
          ...(d.tempoLeituraMin !== undefined && { tempoLeituraMin: d.tempoLeituraMin }),
          ...(d.heroImageUrl !== undefined && { heroImageUrl: d.heroImageUrl }),
          ...(d.heroImageAlt !== undefined && { heroImageAlt: d.heroImageAlt }),
          ...(d.destaque !== undefined && { destaque: d.destaque }),
          ...(d.content !== undefined && { content: d.content }),
          ...(d.ctaContextual !== undefined && { ctaContextual: d.ctaContextual }),
          ...(d.seoTitle !== undefined && { seoTitle: d.seoTitle }),
          ...(d.seoDescription !== undefined && { seoDescription: d.seoDescription }),
          ...(d.ogImageUrl !== undefined && { ogImageUrl: d.ogImageUrl }),
          ...(d.published !== undefined && { published: d.published }),
        },
      });
      return reply.send({ item });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2025")
          return reply.code(404).send({ error: "Artigo não encontrado" });
        if (err.code === "P2002")
          return reply.code(409).send({ error: "Slug já existe" });
      }
      throw err;
    }
  });

  // DELETE /admin/articles/:id
  fastify.delete("/admin/articles/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    try {
      await prisma.article.delete({ where: { id } });
      return reply.code(204).send();
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return reply.code(404).send({ error: "Artigo não encontrado" });
      }
      throw err;
    }
  });
}
