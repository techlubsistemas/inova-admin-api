import { z } from "zod";

const i18nString = z.object({
  pt: z.string().min(1, "PT é obrigatório"),
  en: z.string().nullable().optional(),
});

export const ARTICLE_CATEGORIAS = [
  "analise-de-oleo",
  "lubrificacao-industrial",
  "confiabilidade",
  "manutencao-preditiva",
  "gestao",
  "treinamento",
  "cases",
  "normas",
] as const;

export const createArticleSchema = z.object({
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug usa só letras minúsculas, números e hífens"),
  title: i18nString,
  excerpt: i18nString,
  categoriaSlug: z.string().min(1, "Categoria obrigatória"),
  tags: z.array(z.string()).optional().default([]),
  autorNome: z.string().min(1, "Autor obrigatório"),
  autorCargo: i18nString,
  publicadoEm: z.string().min(1, "Data de publicação obrigatória"),
  tempoLeituraMin: z.number().int().min(1, "Tempo de leitura obrigatório"),
  heroImageUrl: z.string().nullable().optional(),
  heroImageAlt: i18nString.nullable().optional(),
  destaque: z.boolean().optional().default(false),
  content: z.array(z.record(z.unknown())).optional().default([]),
  ctaContextual: z.record(z.unknown()).nullable().optional(),
  seoTitle: i18nString.nullable().optional(),
  seoDescription: i18nString.nullable().optional(),
  ogImageUrl: z.string().nullable().optional(),
  published: z.boolean().optional().default(true),
});

export const updateArticleSchema = createArticleSchema.partial();

export type CreateArticleInput = z.infer<typeof createArticleSchema>;
export type UpdateArticleInput = z.infer<typeof updateArticleSchema>;
