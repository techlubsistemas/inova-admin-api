import type { FastifyInstance } from "fastify";
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";
import {
  createGlossaryTermSchema,
  updateGlossaryTermSchema,
} from "./glossary.schemas.js";

export async function glossaryAdminRoutes(fastify: FastifyInstance) {
  const guard = { preHandler: [fastify.authenticate] };

  // GET /admin/glossary/:id
  fastify.get("/admin/glossary/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const item = await prisma.glossaryTerm.findUnique({ where: { id } });
    if (!item) return reply.code(404).send({ error: "Termo não encontrado" });
    return { item };
  });

  // POST /admin/glossary
  fastify.post("/admin/glossary", guard, async (request, reply) => {
    const parsed = createGlossaryTermSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    try {
      const item = await prisma.glossaryTerm.create({
        data: {
          slug: parsed.data.slug,
          termo: parsed.data.termo,
          sigla: parsed.data.sigla ?? null,
          categoriaSlug: parsed.data.categoriaSlug,
          definicaoCurta: parsed.data.definicaoCurta,
          definicaoLonga: parsed.data.definicaoLonga,
          termosRelacionados: parsed.data.termosRelacionados ?? undefined,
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

  // PUT /admin/glossary/:id
  fastify.put("/admin/glossary/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const parsed = updateGlossaryTermSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    try {
      const item = await prisma.glossaryTerm.update({
        where: { id },
        data: {
          ...(parsed.data.slug !== undefined && { slug: parsed.data.slug }),
          ...(parsed.data.termo !== undefined && { termo: parsed.data.termo }),
          ...(parsed.data.sigla !== undefined && { sigla: parsed.data.sigla }),
          ...(parsed.data.categoriaSlug !== undefined && {
            categoriaSlug: parsed.data.categoriaSlug,
          }),
          ...(parsed.data.definicaoCurta !== undefined && {
            definicaoCurta: parsed.data.definicaoCurta,
          }),
          ...(parsed.data.definicaoLonga !== undefined && {
            definicaoLonga: parsed.data.definicaoLonga,
          }),
          ...(parsed.data.termosRelacionados !== undefined && {
            termosRelacionados: parsed.data.termosRelacionados ?? undefined,
          }),
          ...(parsed.data.published !== undefined && {
            published: parsed.data.published,
          }),
        },
      });
      return reply.send({ item });
    } catch (err) {
      if (err instanceof Prisma.PrismaClientKnownRequestError) {
        if (err.code === "P2025")
          return reply.code(404).send({ error: "Termo não encontrado" });
        if (err.code === "P2002")
          return reply.code(409).send({ error: "Slug já existe" });
      }
      throw err;
    }
  });

  // DELETE /admin/glossary/:id
  fastify.delete("/admin/glossary/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    try {
      await prisma.glossaryTerm.delete({ where: { id } });
      return reply.code(204).send();
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return reply.code(404).send({ error: "Termo não encontrado" });
      }
      throw err;
    }
  });
}
