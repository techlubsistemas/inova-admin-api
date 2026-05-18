// Seed mínimo para testes — bem menos dado que o seed de produção.
// Cria 1 caso, 2 termos de glossário, 1 setor, 1 site_setting "hero", config calculadora.

import { prisma } from "../../src/lib/prisma.js";

const pt = <T>(v: T) => ({ pt: v, en: null });

export async function seedMinimalContent() {
  await prisma.glossaryTerm.create({
    data: {
      slug: "iso-4406-test",
      termo: pt("ISO 4406 (test)"),
      sigla: null,
      categoriaSlug: "norma",
      definicaoCurta: pt("Norma de partículas - test fixture."),
      definicaoLonga: { pt: ["P1.", "P2."], en: null },
      termosRelacionados: undefined,
      published: true,
    },
  });
  await prisma.glossaryTerm.create({
    data: {
      slug: "mtbf-test",
      termo: pt("MTBF (test)"),
      sigla: "MTBF",
      categoriaSlug: "medicao",
      definicaoCurta: pt("Mean Time Between Failures."),
      definicaoLonga: { pt: ["P1."], en: null },
      termosRelacionados: undefined,
      published: true,
    },
  });

  await prisma.sector.create({
    data: {
      slug: "mineracao",
      nome: pt("Mineração"),
      tagline: pt("Tag."),
      descricao: pt("Desc."),
      heroImageUrl: "/img.png",
      equipamentosTipicos: [],
      problemasComuns: [],
      regulamentacao: [],
      faqs: undefined,
      displayOrder: 0,
      published: true,
    },
  });

  await prisma.case.create({
    data: {
      slug: "case-test-1",
      clienteAnonimo: pt("Cliente Test"),
      setorSlug: "mineracao",
      equipamentoSlug: "redutor",
      problemaSlug: "contaminacao",
      ano: "2024",
      duracao: pt("6 meses"),
      resumo: pt("Resumo do caso de teste."),
      heroImageUrl: "/case.png",
      heroImageAlt: pt("Alt"),
      desafio: { pt: ["D1"], en: null },
      diagnostico: { pt: ["D1"], en: null },
      solucao: { pt: ["S1"], en: null },
      kpis: [],
      depoimento: undefined,
      displayOrder: 0,
      published: true,
    },
  });

  await prisma.siteSetting.create({
    data: {
      key: "hero",
      value: {
        title: pt("Test hero"),
        subtitle: pt("Test subtitle"),
        stats: [],
      },
    },
  });

  await prisma.pageMetadata.create({
    data: {
      route: "/",
      title: pt("Home test"),
      description: pt("Home desc test"),
    },
  });

  await prisma.calculatorConfig.create({
    data: {
      id: "default",
      multipliers: { mineracao: { lossFactor: 1.35, mtbfTarget: 18 } },
      defaults: {
        mineracao: {
          ativosCriticos: 25,
          horasAnoOperacao: 8500,
          mtbfMeses: 6,
          custoParadaHora: 80000,
          consumoLubrificanteAno: 35000,
          nivelContaminacao: "alta",
        },
      },
      genericDefaults: {
        ativosCriticos: 15,
        horasAnoOperacao: 8000,
        mtbfMeses: 8,
        custoParadaHora: 35000,
        consumoLubrificanteAno: 15000,
        nivelContaminacao: "media",
      },
      contaminationMultipliers: { baixa: 0.85, media: 1, alta: 1.25, critica: 1.55 },
      copy: { steps: [] },
    },
  });
}
