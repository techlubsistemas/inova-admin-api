import { z } from "zod";

const i18nString = z.object({
  pt: z.string().min(1, "PT é obrigatório"),
  en: z.string().nullable().optional(),
});

export const createSectorSchema = z.object({
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug usa só letras minúsculas, números e hífens"),
  nome: i18nString,
  tagline: i18nString,
  descricao: i18nString,
  heroImageUrl: z.string().nullable().optional(),
  equipamentosTipicos: z.array(z.record(z.unknown())).optional().default([]),
  problemasComuns: z.array(z.record(z.unknown())).optional().default([]),
  regulamentacao: z.array(z.record(z.unknown())).optional().default([]),
  faqs: z.array(z.record(z.unknown())).nullable().optional(),
  seoTitle: i18nString.nullable().optional(),
  seoDescription: i18nString.nullable().optional(),
  ogImageUrl: z.string().nullable().optional(),
  published: z.boolean().optional().default(true),
  displayOrder: z.number().int().optional().default(0),
});

export const updateSectorSchema = createSectorSchema.partial();

export type CreateSectorInput = z.infer<typeof createSectorSchema>;
export type UpdateSectorInput = z.infer<typeof updateSectorSchema>;
