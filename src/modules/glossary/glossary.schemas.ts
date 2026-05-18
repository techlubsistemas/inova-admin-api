import { z } from "zod";

const i18nString = z.object({
  pt: z.string().min(1, "PT é obrigatório"),
  en: z.string().nullable().optional(),
});

const i18nStringArray = z.object({
  pt: z.array(z.string()).min(1, "Pelo menos 1 parágrafo em PT"),
  en: z.array(z.string()).nullable().optional(),
});

const CATEGORIAS = ["medicao", "tecnica", "certificacao", "equipamento", "norma"] as const;

export const createGlossaryTermSchema = z.object({
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, "Slug usa só letras minúsculas, números e hífens"),
  termo: i18nString,
  sigla: z.string().nullable().optional(),
  categoriaSlug: z.enum(CATEGORIAS),
  definicaoCurta: i18nString,
  definicaoLonga: i18nStringArray,
  termosRelacionados: z.array(z.string()).nullable().optional(),
  published: z.boolean().optional().default(true),
});

export const updateGlossaryTermSchema = createGlossaryTermSchema.partial();

export type CreateGlossaryTermInput = z.infer<typeof createGlossaryTermSchema>;
export type UpdateGlossaryTermInput = z.infer<typeof updateGlossaryTermSchema>;
