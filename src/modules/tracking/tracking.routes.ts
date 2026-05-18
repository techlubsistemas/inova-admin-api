import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { prisma } from "../../lib/prisma.js";

const pageViewSchema = z.object({
  sessionId: z.string().min(1),
  path: z.string().min(1),
  referrer: z.string().optional().nullable(),
  utmSource: z.string().optional().nullable(),
  utmMedium: z.string().optional().nullable(),
  utmCampaign: z.string().optional().nullable(),
  locale: z.string().optional().default("pt"),
});

const trackEventSchema = z.object({
  sessionId: z.string().min(1),
  eventName: z.string().min(1),
  elementId: z.string().optional().nullable(),
  path: z.string().min(1),
  properties: z.record(z.unknown()).optional().nullable(),
});

function deviceFromUA(ua: string | undefined): string | null {
  if (!ua) return null;
  if (/Mobi|Android|iPhone|iPad/i.test(ua)) return "mobile";
  return "desktop";
}

export async function trackingRoutes(fastify: FastifyInstance) {
  // POST /public/track/pageview
  fastify.post("/public/track/pageview", async (request, reply) => {
    const parsed = pageViewSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: "ValidationError" });
    }
    const ua = request.headers["user-agent"] ?? undefined;
    await prisma.pageView.create({
      data: {
        sessionId: parsed.data.sessionId,
        path: parsed.data.path,
        referrer: parsed.data.referrer ?? null,
        utmSource: parsed.data.utmSource ?? null,
        utmMedium: parsed.data.utmMedium ?? null,
        utmCampaign: parsed.data.utmCampaign ?? null,
        userAgent: ua,
        deviceType: deviceFromUA(ua),
        locale: parsed.data.locale,
      },
    });
    return reply.code(204).send();
  });

  // POST /public/track/event
  fastify.post("/public/track/event", async (request, reply) => {
    const parsed = trackEventSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.code(400).send({ error: "ValidationError" });
    }
    await prisma.trackEvent.create({
      data: {
        sessionId: parsed.data.sessionId,
        eventName: parsed.data.eventName,
        elementId: parsed.data.elementId ?? null,
        path: parsed.data.path,
        properties: parsed.data.properties ?? undefined,
      },
    });
    return reply.code(204).send();
  });

  // GET /admin/analytics/overview — sobrescreve placeholder em content.routes
  const guard = { preHandler: [fastify.authenticate] };
  fastify.get("/admin/analytics/summary", guard, async () => {
    const now = new Date();
    const last7 = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const last30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const [
      pageViewsTotal,
      pageViews7d,
      pageViews30d,
      leadsTotal,
      leads7d,
      leadsByStatus,
      topPaths,
      topEvents,
    ] = await Promise.all([
      prisma.pageView.count(),
      prisma.pageView.count({ where: { createdAt: { gte: last7 } } }),
      prisma.pageView.count({ where: { createdAt: { gte: last30 } } }),
      prisma.calculatorLead.count(),
      prisma.calculatorLead.count({ where: { createdAt: { gte: last7 } } }),
      prisma.calculatorLead.groupBy({
        by: ["status"],
        _count: { _all: true },
      }),
      prisma.pageView.groupBy({
        by: ["path"],
        _count: { _all: true },
        orderBy: { _count: { path: "desc" } },
        take: 10,
        where: { createdAt: { gte: last30 } },
      }),
      prisma.trackEvent.groupBy({
        by: ["eventName"],
        _count: { _all: true },
        orderBy: { _count: { eventName: "desc" } },
        take: 10,
        where: { createdAt: { gte: last30 } },
      }),
    ]);

    return {
      pageViewsTotal,
      pageViews7d,
      pageViews30d,
      leadsTotal,
      leads7d,
      leadsByStatus: leadsByStatus.map((g) => ({
        status: g.status,
        count: g._count._all,
      })),
      topPaths: topPaths.map((g) => ({ path: g.path, count: g._count._all })),
      topEvents: topEvents.map((g) => ({
        eventName: g.eventName,
        count: g._count._all,
      })),
    };
  });
}
