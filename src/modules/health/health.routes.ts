import type { FastifyInstance } from "fastify";
import { prisma } from "../../lib/prisma.js";

export async function healthRoutes(fastify: FastifyInstance) {
  fastify.get("/health", async () => ({
    ok: true,
    service: "inova-api",
    timestamp: new Date().toISOString(),
  }));

  fastify.get("/health/db", async (_request, reply) => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { ok: true, db: "up" };
    } catch (err) {
      return reply.code(500).send({ ok: false, db: "down", error: String(err) });
    }
  });
}
