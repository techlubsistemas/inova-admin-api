// Taxonomia compartilhada — espelha src/lib/taxonomy.ts do site institucional.

export const SETORES = {
  mineracao: "Mineração",
  "papel-celulose": "Papel & Celulose",
  cimento: "Cimento",
  alimentos: "Alimentos & Bebidas",
  siderurgia: "Siderurgia",
  "geracao-de-energia": "Geração de Energia",
} as const;

export const EQUIPAMENTOS = {
  redutor: "Redutor",
  compressor: "Compressor",
  turbina: "Turbina",
  mancal: "Mancal",
  bomba: "Bomba",
  motor: "Motor elétrico",
  prensa: "Prensa",
} as const;

export const PROBLEMAS = {
  contaminacao: "Contaminação",
  desgaste: "Desgaste prematuro",
  "falha-viscosidade": "Falha de viscosidade",
  oxidacao: "Oxidação do lubrificante",
  "selecao-incorreta": "Seleção incorreta",
  "programa-inexistente": "Programa inexistente",
} as const;

export const CATEGORIAS_BLOG = {
  normas: "Normas & ISO",
  analise: "Análise técnica",
  manutencao: "Manutenção preditiva",
  selecao: "Seleção de lubrificantes",
  "estudos-de-caso": "Estudos de caso",
} as const;

export const CATEGORIAS_GLOSSARIO = {
  medicao: "Medição",
  tecnica: "Técnica",
  certificacao: "Certificação",
  equipamento: "Equipamento",
  norma: "Norma",
} as const;

// Helper para criar campos i18n preenchendo só PT (EN vazio até admin traduzir)
export function pt<T>(value: T): { pt: T; en: T | null } {
  return { pt: value, en: null };
}
