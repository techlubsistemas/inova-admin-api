import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "../../lib/prisma.js";

const createLeadSchema = z.object({
  nome: z.string().min(2, "Nome obrigatório"),
  email: z.string().email("Email inválido"),
  telefone: z.string().min(8, "Telefone obrigatório"),
  empresa: z.string().optional().nullable(),
  cargo: z.string().optional().nullable(),
  inputs: z.record(z.unknown()).optional().default({}),
  outputs: z.record(z.unknown()).optional().default({}),
  locale: z.string().optional().default("pt"),
  referrer: z.string().optional().nullable(),
  utmSource: z.string().optional().nullable(),
  utmMedium: z.string().optional().nullable(),
  utmCampaign: z.string().optional().nullable(),
  utmContent: z.string().optional().nullable(),
  consentLgpd: z.boolean().optional().default(false),
});

const updateStatusSchema = z.object({
  status: z.enum(["novo", "contatado", "qualificado", "ganho", "perdido"]),
  notasAdmin: z.string().nullable().optional(),
});

export async function leadsRoutes(fastify: FastifyInstance) {
  // POST /public/leads — captura de lead pelo site (sem auth)
  fastify.post("/public/leads", async (request, reply) => {
    const parsed = createLeadSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const item = await prisma.calculatorLead.create({
      data: {
        nome: parsed.data.nome,
        email: parsed.data.email,
        telefone: parsed.data.telefone,
        empresa: parsed.data.empresa ?? null,
        cargo: parsed.data.cargo ?? null,
        inputs: parsed.data.inputs,
        outputs: parsed.data.outputs,
        locale: parsed.data.locale,
        referrer: parsed.data.referrer ?? null,
        utmSource: parsed.data.utmSource ?? null,
        utmMedium: parsed.data.utmMedium ?? null,
        utmCampaign: parsed.data.utmCampaign ?? null,
        utmContent: parsed.data.utmContent ?? null,
        userAgent: request.headers["user-agent"] ?? null,
        consentLgpd: parsed.data.consentLgpd,
      },
    });
    return reply.code(201).send({ ok: true, id: item.id });
  });

  // PATCH /admin/leads/:id — atualiza status e notas
  const guard = { preHandler: [fastify.authenticate] };
  fastify.patch("/admin/leads/:id", guard, async (request, reply) => {
    const { id } = request.params as { id: string };
    const parsed = updateStatusSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    try {
      const item = await prisma.calculatorLead.update({
        where: { id },
        data: {
          status: parsed.data.status,
          ...(parsed.data.notasAdmin !== undefined && { notasAdmin: parsed.data.notasAdmin }),
        },
      });
      return reply.send({ item });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === "P2025"
      ) {
        return reply.code(404).send({ error: "Lead não encontrado" });
      }
      throw err;
    }
  });
}
