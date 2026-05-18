import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";

const i18nString = z.object({
  pt: z.string().min(1),
  en: z.string().nullable().optional(),
});

const updateSettingSchema = z.object({
  value: z.record(z.unknown()),
});

const updateSeoSchema = z.object({
  title: i18nString.optional(),
  description: i18nString.optional(),
  ogImageUrl: z.string().nullable().optional(),
});

export async function settingsAdminRoutes(fastify: FastifyInstance) {
  const guard = { preHandler: [fastify.authenticate] };

  // PUT /admin/settings/:key — atualiza valor de uma setting por chave
  fastify.put("/admin/settings/:key", guard, async (request, reply) => {
    const { key } = request.params as { key: string };
    const parsed = updateSettingSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const existing = await prisma.siteSetting.findUnique({ where: { key } });
    if (!existing) {
      return reply.code(404).send({ error: "Setting não encontrada" });
    }
    const item = await prisma.siteSetting.update({
      where: { key },
      data: { value: parsed.data.value },
    });
    return reply.send({ item });
  });

  // PUT /admin/seo/:route — atualiza metadata SEO de uma rota
  // O parâmetro :route usa * para capturar barras (ex: /blog/como-lubrificar)
  fastify.put("/admin/seo", guard, async (request, reply) => {
    const body = request.body as { route: string } & z.infer<typeof updateSeoSchema>;
    const { route, ...rest } = body;
    if (!route) {
      return reply.code(400).send({ error: "Campo 'route' obrigatório" });
    }
    const parsed = updateSeoSchema.safeParse(rest);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const existing = await prisma.pageMetadata.findUnique({ where: { route } });
    if (!existing) {
      return reply.code(404).send({ error: "Rota não encontrada" });
    }
    const item = await prisma.pageMetadata.update({
      where: { route },
      data: {
        ...(parsed.data.title !== undefined && { title: parsed.data.title }),
        ...(parsed.data.description !== undefined && { description: parsed.data.description }),
        ...(parsed.data.ogImageUrl !== undefined && { ogImageUrl: parsed.data.ogImageUrl }),
      },
    });
    return reply.send({ item });
  });
}
