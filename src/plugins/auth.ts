// Plugin que injeta um decorator `authenticate` em rotas que devem exigir JWT.
// Uso: `fastify.get('/admin/me', { preHandler: [fastify.authenticate] }, ...)`

import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import fp from "fastify-plugin";

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
  interface FastifyJWT {
    payload: { sub: string; email: string };
    user: { sub: string; email: string };
  }
}

export default fp(async function authPlugin(fastify: FastifyInstance) {
  fastify.decorate(
    "authenticate",
    async (request: FastifyRequest, reply: FastifyReply) => {
      try {
        await request.jwtVerify();
        request.log.info(
          { url: request.url, user: request.user },
          "[auth] jwtVerify ok",
        );
      } catch (err) {
        request.log.warn(
          {
            url: request.url,
            method: request.method,
            authHeader: request.headers.authorization ? "present" : "missing",
            cookieToken: request.cookies?.inova_admin_token ? "present" : "missing",
            err: (err as Error).message,
          },
          "[auth] jwtVerify failed",
        );
        reply.code(401).send({ error: "Unauthorized", reason: (err as Error).message });
      }
    },
  );
});
