import type { FastifyInstance } from "fastify";
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";
import { createSectorSchema, updateSectorSchema } from "./sectors.schemas.js";

export async function sectorsAdminRoutes(fastify: FastifyInstance) {
  const guard = { preHandler: [fastify.authenticate] };

  // GET /admin/sectors/:id
  fastify.get("/admin/sectors/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await prisma.sector.findUnique({ where: { id } });
    if (!item) return reply.code(404).send({ error: "Setor não encontrado" });
    return { item };
  });

  // POST /admin/sectors
  fastify.post("/admin/sectors", guard, async (request, reply) => {
    const parsed = createSectorSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    try {
      const item = await prisma.sector.create({
        data: {
          slug: parsed.data.slug,
          nome: parsed.data.nome,
          tagline: parsed.data.tagline,
          descricao: parsed.data.descricao,
          heroImageUrl: parsed.data.heroImageUrl ?? null,
          equipamentosTipicos: parsed.data.equipamentosTipicos ?? [],
          problemasComuns: parsed.data.problemasComuns ?? [],
          regulamentacao: parsed.data.regulamentacao ?? [],
          faqs: parsed.data.faqs ?? undefined,
          seoTitle: parsed.data.seoTitle ?? undefined,
          seoDescription: parsed.data.seoDescription ?? undefined,
          ogImageUrl: parsed.data.ogImageUrl ?? null,
          published: parsed.data.published ?? true,
          displayOrder: parsed.data.displayOrder ?? 0,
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

  // PUT /admin/sectors/:id
  fastify.put("/admin/sectors/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const parsed = updateSectorSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const d = parsed.data;
    try {
      const item = await prisma.sector.update({
        where: { id },
        data: {
          ...(d.slug !== undefined && { slug: d.slug }),
          ...(d.nome !== undefined && { nome: d.nome }),
          ...(d.tagline !== undefined && { tagline: d.tagline }),
          ...(d.descricao !== undefined && { descricao: d.descricao }),
          ...(d.heroImageUrl !== undefined && { heroImageUrl: d.heroImageUrl }),
          ...(d.equipamentosTipicos !== undefined && { equipamentosTipicos: d.equipamentosTipicos }),
          ...(d.problemasComuns !== undefined && { problemasComuns: d.problemasComuns }),
          ...(d.regulamentacao !== undefined && { regulamentacao: d.regulamentacao }),
          ...(d.faqs !== undefined && { faqs: d.faqs }),
          ...(d.seoTitle !== undefined && { seoTitle: d.seoTitle }),
          ...(d.seoDescription !== undefined && { seoDescription: d.seoDescription }),
          ...(d.ogImageUrl !== undefined && { ogImageUrl: d.ogImageUrl }),
          ...(d.published !== undefined && { published: d.published }),
          ...(d.displayOrder !== undefined && { displayOrder: d.displayOrder }),
        },
      });
      return reply.send({ item });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2025")
          return reply.code(404).send({ error: "Setor não encontrado" });
        if (err.code === "P2002")
          return reply.code(409).send({ error: "Slug já existe" });
      }
      throw err;
    }
  });

  // DELETE /admin/sectors/:id
  fastify.delete("/admin/sectors/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    try {
      await prisma.sector.delete({ where: { id } });
      return reply.code(204).send();
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return reply.code(404).send({ error: "Setor não encontrado" });
      }
      throw err;
    }
  });
}
