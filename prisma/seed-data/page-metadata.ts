// Metadata SEO por página estática. Páginas dinâmicas (cases/:slug, blog/:slug)
// puxam metadata do próprio registro do item.

import { pt } from "./taxonomy.js";

export const pageMetadataSeed = [
  {
    route: "/",
    title: pt(
      "Inova Lubrificantes · Engenharia de Lubrificação Industrial com IA",
    ),
    description: pt(
      "Diagnóstico, monitoramento e inteligência artificial aplicados à lubrificação dos seus ativos. Descubra onde sua planta perde dinheiro e quanto.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/calculadora",
    title: pt("Calculadora de Perdas · Inova Lubrificantes"),
    description: pt(
      "Calcule em 5 minutos quanto sua planta perde por ano com programa de lubrificação inadequado. Diagnóstico baseado em benchmarks setoriais.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/cases",
    title: pt("Cases de Cliente · Inova Lubrificantes"),
    description: pt(
      "Resultados reais com KPIs antes/depois em plantas de mineração, papel-celulose, cimento, alimentos, siderurgia e geração de energia.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/blog",
    title: pt("Blog Técnico · Inova Lubrificantes"),
    description: pt(
      "Artigos sobre normas, análise técnica, manutenção preditiva e seleção de lubrificantes — escritos por engenheiros certificados.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/glossario",
    title: pt("Glossário Técnico · Inova Lubrificantes"),
    description: pt(
      "Definições objetivas de termos técnicos de lubrificação industrial: ISO 4406, ferrografia, MTBF, FMEA, RCM e mais.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/industrias",
    title: pt("Indústrias Atendidas · Inova Lubrificantes"),
    description: pt(
      "Equipamentos críticos, problemas comuns e regulamentação por setor: mineração, papel-celulose, cimento, alimentos, siderurgia e energia.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/materiais",
    title: pt("Materiais para Download · Inova Lubrificantes"),
    description: pt(
      "PDFs técnicos, normas, checklists e fichas para download — material de apoio para engenheiros de manutenção e confiabilidade.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/politica-de-privacidade",
    title: pt("Política de Privacidade · Inova Lubrificantes"),
    description: pt(
      "Como tratamos seus dados pessoais em conformidade com a LGPD.",
    ),
    ogImageUrl: null,
  },
  {
    route: "/termos-de-uso",
    title: pt("Termos de Uso · Inova Lubrificantes"),
    description: pt("Condições de uso deste site e suas ferramentas."),
    ogImageUrl: null,
  },
];
