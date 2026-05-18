import type { FastifyInstance } from "fastify";
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";
import { createCaseSchema, updateCaseSchema } from "./cases.schemas.js";

export async function casesAdminRoutes(fastify: FastifyInstance) {
  const guard = { preHandler: [fastify.authenticate] };

  // GET /admin/cases/:id
  fastify.get("/admin/cases/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    request.log.info({ id }, "[cases] GET /admin/cases/:id");
    try {
      const item = await prisma.case.findUnique({ where: { id } });
      if (!item) {
        request.log.warn({ id }, "[cases] not found");
        return reply.code(404).send({ error: "Case não encontrado" });
      }
      request.log.info({ id }, "[cases] found");
      return { item };
    } catch (err) {
      request.log.error({ id, err }, "[cases] GET failed");
      throw err;
    }
  });

  // POST /admin/cases
  fastify.post("/admin/cases", guard, async (request, reply) => {
    const parsed = createCaseSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    try {
      const item = await prisma.case.create({
        data: {
          slug: parsed.data.slug,
          clienteAnonimo: parsed.data.clienteAnonimo,
          setorSlug: parsed.data.setorSlug,
          equipamentoSlug: parsed.data.equipamentoSlug,
          problemaSlug: parsed.data.problemaSlug,
          ano: parsed.data.ano,
          duracao: parsed.data.duracao,
          resumo: parsed.data.resumo,
          heroImageUrl: parsed.data.heroImageUrl ?? null,
          heroImageAlt: parsed.data.heroImageAlt ?? undefined,
          desafio: parsed.data.desafio,
          diagnostico: parsed.data.diagnostico,
          solucao: parsed.data.solucao,
          kpis: parsed.data.kpis,
          depoimento: parsed.data.depoimento ?? undefined,
          tagsExtras: parsed.data.tagsExtras ?? undefined,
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

  // PUT /admin/cases/:id
  fastify.put("/admin/cases/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const parsed = updateCaseSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const d = parsed.data;
    try {
      const item = await prisma.case.update({
        where: { id },
        data: {
          ...(d.slug !== undefined && { slug: d.slug }),
          ...(d.clienteAnonimo !== undefined && { clienteAnonimo: d.clienteAnonimo }),
          ...(d.setorSlug !== undefined && { setorSlug: d.setorSlug }),
          ...(d.equipamentoSlug !== undefined && { equipamentoSlug: d.equipamentoSlug }),
          ...(d.problemaSlug !== undefined && { problemaSlug: d.problemaSlug }),
          ...(d.ano !== undefined && { ano: d.ano }),
          ...(d.duracao !== undefined && { duracao: d.duracao }),
          ...(d.resumo !== undefined && { resumo: d.resumo }),
          ...(d.heroImageUrl !== undefined && { heroImageUrl: d.heroImageUrl }),
          ...(d.heroImageAlt !== undefined && { heroImageAlt: d.heroImageAlt }),
          ...(d.desafio !== undefined && { desafio: d.desafio }),
          ...(d.diagnostico !== undefined && { diagnostico: d.diagnostico }),
          ...(d.solucao !== undefined && { solucao: d.solucao }),
          ...(d.kpis !== undefined && { kpis: d.kpis }),
          ...(d.depoimento !== undefined && { depoimento: d.depoimento }),
          ...(d.tagsExtras !== undefined && { tagsExtras: d.tagsExtras }),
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
          return reply.code(404).send({ error: "Case não encontrado" });
        if (err.code === "P2002")
          return reply.code(409).send({ error: "Slug já existe" });
      }
      throw err;
    }
  });

  // DELETE /admin/cases/:id
  fastify.delete("/admin/cases/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    request.log.info({ id }, "[cases] DELETE /admin/cases/:id");
    try {
      await prisma.case.delete({ where: { id } });
      request.log.info({ id }, "[cases] deleted");
      return reply.code(204).send();
    } catch (err) {
      request.log.error({ id, err }, "[cases] DELETE failed");
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return reply.code(404).send({ error: "Case não encontrado" });
      }
      throw err;
    }
  });
}
