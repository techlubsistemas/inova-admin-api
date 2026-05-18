import Fastify from "fastify";
import cors from "@fastify/cors";
import cookie from "@fastify/cookie";
import jwt from "@fastify/jwt";

import { env, corsOrigins } from "./env.js";
import authPlugin from "./plugins/auth.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { contentRoutes } from "./modules/content/content.routes.js";
import { glossaryAdminRoutes } from "./modules/glossary/glossary.routes.js";
import { casesAdminRoutes } from "./modules/cases/cases.routes.js";
import { articlesAdminRoutes } from "./modules/articles/articles.routes.js";
import { sectorsAdminRoutes } from "./modules/sectors/sectors.routes.js";
import { settingsAdminRoutes } from "./modules/settings/settings.routes.js";
import { publicRoutes } from "./modules/public/public.routes.js";
import { leadsRoutes } from "./modules/leads/leads.routes.js";
import { trackingRoutes } from "./modules/tracking/tracking.routes.js";

export async function buildServer() {
  const fastify = Fastify({
    logger:
      env.NODE_ENV === "test"
        ? false
        : {
            transport:
              env.NODE_ENV === "development"
                ? {
                    target: "pino-pretty",
                    options: { translateTime: "HH:MM:ss", ignore: "pid,hostname" },
                  }
                : undefined,
            level: env.NODE_ENV === "production" ? "info" : "debug",
          },
  });

  // Core plugins
  await fastify.register(cors, {
    origin: corsOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  });

  await fastify.register(cookie, { secret: env.COOKIE_SECRET });

  await fastify.register(jwt, {
    secret: env.JWT_SECRET,
    cookie: { cookieName: "inova_admin_token", signed: false },
  });

  await fastify.register(authPlugin);

  // Routes
  await fastify.register(healthRoutes);
  await fastify.register(authRoutes);
  await fastify.register(contentRoutes);
  await fastify.register(glossaryAdminRoutes);
  await fastify.register(casesAdminRoutes);
  await fastify.register(articlesAdminRoutes);
  await fastify.register(sectorsAdminRoutes);
  await fastify.register(settingsAdminRoutes);
  await fastify.register(publicRoutes);
  await fastify.register(leadsRoutes);
  await fastify.register(trackingRoutes);

  // Root
  fastify.get("/", async () => ({
    name: "inova-api",
    version: "0.1.0",
    status: "ok",
    endpoints: {
      health: "/health",
      healthDb: "/health/db",
      login: "POST /auth/login",
      me: "GET /admin/me",
    },
  }));

  return fastify;
}

async function main() {
  const server = await buildServer();
  try {
    const address = await server.listen({ port: env.PORT, host: env.HOST });
    server.log.info(`🚀 inova-api rodando em ${address}`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

// Apenas inicia o listen se for executado diretamente (não em testes)
if (process.env.NODE_ENV !== "test") {
  main();
}
