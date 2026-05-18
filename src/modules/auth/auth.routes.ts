import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";
import { comparePassword, hashPassword } from "../../lib/hash.js";
import { changePasswordSchema, loginSchema } from "./auth.schemas.js";

export async function authRoutes(fastify: FastifyInstance) {
  // POST /auth/login
  fastify.post("/auth/login", async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({
        error: "ValidationError",
        details: parsed.error.flatten().fieldErrors,
      });
    }
    const { email, password } = parsed.data;

    const user = await prisma.adminUser.findUnique({ where: { email } });
    if (!user) {
      return reply.code(401).send({ error: "Credenciais inválidas" });
    }

    const ok = await comparePassword(password, user.passwordHash);
    if (!ok) {
      return reply.code(401).send({ error: "Credenciais inválidas" });
    }

    const token = fastify.jwt.sign(
      { sub: user.id, email: user.email },
      { expiresIn: "7d" },
    );

    return reply.send({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  });

  // POST /auth/logout (não tem estado, só serve para o client limpar)
  fastify.post("/auth/logout", async (_request, reply) => {
    return reply.code(204).send();
  });

  // GET /admin/me
  fastify.get(
    "/admin/me",
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const payload = request.user as { sub: string; email: string };
      const user = await prisma.adminUser.findUnique({
        where: { id: payload.sub },
        select: { id: true, email: true, name: true, role: true, createdAt: true },
      });
      if (!user) {
        return reply.code(404).send({ error: "Usuário não encontrado" });
      }
      return reply.send({ user });
    },
  );

  // POST /admin/change-password
  fastify.post(
    "/admin/change-password",
    { preHandler: [fastify.authenticate] },
    async (request, reply) => {
      const parsed = changePasswordSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.code(400).send({
          error: "ValidationError",
          details: parsed.error.flatten().fieldErrors,
        });
      }
      const payload = request.user as { sub: string };
      const user = await prisma.adminUser.findUnique({ where: { id: payload.sub } });
      if (!user) {
        return reply.code(404).send({ error: "Usuário não encontrado" });
      }
      const ok = await comparePassword(parsed.data.currentPassword, user.passwordHash);
      if (!ok) {
        return reply.code(401).send({ error: "Senha atual incorreta" });
      }
      const newHash = await hashPassword(parsed.data.newPassword);
      await prisma.adminUser.update({
        where: { id: user.id },
        data: { passwordHash: newHash },
      });
      return reply.send({ ok: true });
    },
  );
}
