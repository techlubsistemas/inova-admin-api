// Constrói uma instância Fastify isolada para cada teste.
// Usa fastify.inject() — mais rápido que subir HTTP real.

import type { FastifyInstance } from "fastify";
import { buildServer } from "../../src/server.js";

export async function buildApp(): Promise<FastifyInstance> {
  const app = await buildServer();
  await app.ready();
  return app;
}
