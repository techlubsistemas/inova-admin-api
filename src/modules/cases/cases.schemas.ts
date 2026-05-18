import { z } from "zod";

const i18nString = z.object({
  pt: z.string().min(1, "PT é obrigatório"),
  en: z.string().nullable().optional(),
});

const i18nStringArray = z.object({
  pt: z.array(z.string()).min(1, "Pelo menos 1 parágrafo em PT"),
  en: z.array(z.string()).nullable().optional(),
});

const kpiSchema = z.object({
  label: i18nString,
  before: z.string(),
  after: z.string(),
  delta: z.string(),
  tone: z.enum(["positive", "negative", "neutral"]).default("positive"),
});

const depoimentoSchema = z.object({
  quote: i18nString,
  autor: z.string(),
  cargo: i18nString,
});

export const createCaseSchema = z.object({
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug usa só letras minúsculas, números e hífens"),
  clienteAnonimo: i18nString,
  setorSlug: z.string().min(1, "Setor obrigatório"),
  equipamentoSlug: z.string().min(1, "Equipamento obrigatório"),
  problemaSlug: z.string().min(1, "Problema obrigatório"),
  ano: z.string().min(4, "Ano obrigatório"),
  duracao: i18nString,
  resumo: i18nString,
  heroImageUrl: z.string().nullable().optional(),
  heroImageAlt: i18nString.nullable().optional(),
  desafio: i18nStringArray,
  diagnostico: i18nStringArray,
  solucao: i18nStringArray,
  kpis: z.array(kpiSchema).min(1, "Pelo menos 1 KPI"),
  depoimento: depoimentoSchema.nullable().optional(),
  tagsExtras: z.array(z.string()).nullable().optional(),
  seoTitle: i18nString.nullable().optional(),
  seoDescription: i18nString.nullable().optional(),
  ogImageUrl: z.string().nullable().optional(),
  published: z.boolean().optional().default(true),
  displayOrder: z.number().int().optional().default(0),
});

export const updateCaseSchema = createCaseSchema.partial();

export type CreateCaseInput = z.infer<typeof createCaseSchema>;
export type UpdateCaseInput = z.infer<typeof updateCaseSchema>;
