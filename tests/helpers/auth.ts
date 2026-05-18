import type { FastifyInstance } from "fastify";

export async function loginAsAdmin(
  app: FastifyInstance,
  email = "admin@inova.com",
  password = "inova123",
): Promise<string> {
  const res = await app.inject({
    method: "POST",
    url: "/auth/login",
    payload: { email, password },
  });
  const body = res.json() as { token?: string; error?: string };
  if (!body.token) {
    throw new Error(
      `Falha ao logar como admin de teste: status=${res.statusCode} error=${body.error}`,
    );
  }
  return body.token;
}

export function authHeader(token: string) {
  return { authorization: `Bearer ${token}` };
}
