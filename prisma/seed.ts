// Seed inicial — popula o banco com TODO o conteúdo atual do site institucional
// (cases, artigos, glossário, setores, calculadora, seções da home, SEO)
// e cria o usuário admin inicial usando as credenciais do .env.

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

import { casesSeed } from "./seed-data/cases.js";
import { glossarySeed } from "./seed-data/glossary.js";
import { sectorsSeed } from "./seed-data/sectors.js";
import { siteSettingsSeed } from "./seed-data/site-settings.js";
import { pageMetadataSeed } from "./seed-data/page-metadata.js";
import {
  calculatorContaminationMultipliers,
  calculatorCopy,
  calculatorDefaults,
  calculatorGenericDefaults,
  calculatorMultipliers,
} from "./seed-data/calculator.js";

dotenv.config();

const prisma = new PrismaClient();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Caminho relativo até o site institucional, onde os artigos vivem como .ts.
// Permite override via env caso a estrutura de pastas mude.
const INSTITUTIONAL_PATH =
  process.env.INSTITUTIONAL_PATH ??
  path.resolve(__dirname, "..", "..", "inova-institutional");

function pt<T>(value: T): { pt: T; en: T | null } {
  return { pt: value, en: null };
}

async function seedAdmin() {
  const email = process.env.SEED_ADMIN_EMAIL ?? "admin@inova.com";
  const password = process.env.SEED_ADMIN_PASSWORD ?? "inova123";
  const name = process.env.SEED_ADMIN_NAME ?? "Admin Inova";

  const existing = await prisma.adminUser.findUnique({ where: { email } });
  if (existing) {
    console.log(`✓ Admin user ${email} já existe — pulando.`);
    return;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.adminUser.create({
    data: { email, passwordHash, name, role: "admin" },
  });
  console.log(`✓ Admin user criado: ${email} (senha do .env)`);
}

async function seedSiteSettings() {
  for (const setting of siteSettingsSeed) {
    await prisma.siteSetting.upsert({
      where: { key: setting.key },
      create: { key: setting.key, value: setting.value as object },
      update: { value: setting.value as object },
    });
  }
  console.log(`✓ ${siteSettingsSeed.length} site settings inseridos.`);
}

async function seedPageMetadata() {
  for (const meta of pageMetadataSeed) {
    await prisma.pageMetadata.upsert({
      where: { route: meta.route },
      create: {
        route: meta.route,
        title: meta.title,
        description: meta.description,
        ogImageUrl: meta.ogImageUrl,
      },
      update: {
        title: meta.title,
        description: meta.description,
        ogImageUrl: meta.ogImageUrl,
      },
    });
  }
  console.log(`✓ ${pageMetadataSeed.length} page metadata inseridos.`);
}

async function seedCalculatorConfig() {
  await prisma.calculatorConfig.upsert({
    where: { id: "default" },
    create: {
      id: "default",
      multipliers: calculatorMultipliers,
      defaults: calculatorDefaults,
      genericDefaults: calculatorGenericDefaults,
      contaminationMultipliers: calculatorContaminationMultipliers,
      copy: calculatorCopy as unknown as object,
    },
    update: {
      multipliers: calculatorMultipliers,
      defaults: calculatorDefaults,
      genericDefaults: calculatorGenericDefaults,
      contaminationMultipliers: calculatorContaminationMultipliers,
      copy: calculatorCopy as unknown as object,
    },
  });
  console.log("✓ Calculator config inserido.");
}

async function seedSectors() {
  for (const s of sectorsSeed) {
    await prisma.sector.upsert({
      where: { slug: s.slug },
      create: {
        slug: s.slug,
        nome: s.nome,
        tagline: s.tagline,
        descricao: s.descricao,
        heroImageUrl: s.heroImageUrl,
        equipamentosTipicos: s.equipamentosTipicos,
        problemasComuns: s.problemasComuns,
        regulamentacao: s.regulamentacao,
        faqs: s.faqs ?? undefined,
        displayOrder: s.displayOrder,
        published: true,
      },
      update: {
        nome: s.nome,
        tagline: s.tagline,
        descricao: s.descricao,
        heroImageUrl: s.heroImageUrl,
        equipamentosTipicos: s.equipamentosTipicos,
        problemasComuns: s.problemasComuns,
        regulamentacao: s.regulamentacao,
        faqs: s.faqs ?? undefined,
        displayOrder: s.displayOrder,
      },
    });
  }
  console.log(`✓ ${sectorsSeed.length} setores inseridos.`);
}

async function seedGlossary() {
  for (const t of glossarySeed) {
    await prisma.glossaryTerm.upsert({
      where: { slug: t.slug },
      create: {
        slug: t.slug,
        termo: t.termo,
        sigla: t.sigla,
        categoriaSlug: t.categoriaSlug,
        definicaoCurta: t.definicaoCurta,
        definicaoLonga: t.definicaoLonga,
        termosRelacionados: t.termosRelacionados ?? undefined,
        published: true,
      },
      update: {
        termo: t.termo,
        sigla: t.sigla,
        categoriaSlug: t.categoriaSlug,
        definicaoCurta: t.definicaoCurta,
        definicaoLonga: t.definicaoLonga,
        termosRelacionados: t.termosRelacionados ?? undefined,
      },
    });
  }
  console.log(`✓ ${glossarySeed.length} termos de glossário inseridos.`);
}

async function seedCases() {
  for (const c of casesSeed) {
    await prisma.case.upsert({
      where: { slug: c.slug },
      create: {
        slug: c.slug,
        clienteAnonimo: c.clienteAnonimo,
        setorSlug: c.setorSlug,
        equipamentoSlug: c.equipamentoSlug,
        problemaSlug: c.problemaSlug,
        ano: c.ano,
        duracao: c.duracao,
        resumo: c.resumo,
        heroImageUrl: c.heroImageUrl,
        heroImageAlt: c.heroImageAlt,
        desafio: c.desafio,
        diagnostico: c.diagnostico,
        solucao: c.solucao,
        kpis: c.kpis as unknown as object,
        depoimento: c.depoimento ?? undefined,
        displayOrder: c.displayOrder,
        published: true,
      },
      update: {
        clienteAnonimo: c.clienteAnonimo,
        setorSlug: c.setorSlug,
        equipamentoSlug: c.equipamentoSlug,
        problemaSlug: c.problemaSlug,
        ano: c.ano,
        duracao: c.duracao,
        resumo: c.resumo,
        heroImageUrl: c.heroImageUrl,
        heroImageAlt: c.heroImageAlt,
        desafio: c.desafio,
        diagnostico: c.diagnostico,
        solucao: c.solucao,
        kpis: c.kpis as unknown as object,
        depoimento: c.depoimento ?? undefined,
        displayOrder: c.displayOrder,
      },
    });
  }
  console.log(`✓ ${casesSeed.length} cases inseridos.`);
}

// Articles: importa dinamicamente do projeto institucional via tsx.
// Se a pasta não existir (caso o API esteja em outro repo isolado), pula.
async function seedArticles() {
  const articlesIndexPath = path.join(
    INSTITUTIONAL_PATH,
    "src",
    "content",
    "articles",
    "index.ts",
  );

  if (!fs.existsSync(articlesIndexPath)) {
    console.warn(
      `⚠ Pasta de artigos não encontrada em ${articlesIndexPath} — pulando seed de artigos.`,
    );
    console.warn(
      "  Você pode setar INSTITUTIONAL_PATH no .env apontando para o projeto inova-institutional.",
    );
    return;
  }

  // Dynamic import via file URL para tsx resolver TS.
  const moduleUrl = pathToFileURL(articlesIndexPath).href;
  const mod: { articles: SourceArticle[] } = await import(moduleUrl);
  const sourceArticles = mod.articles;

  for (const a of sourceArticles) {
    await prisma.article.upsert({
      where: { slug: a.slug },
      create: {
        slug: a.slug,
        title: pt(a.title),
        excerpt: pt(a.excerpt),
        categoriaSlug: a.categoria,
        tags: a.tags,
        autorNome: a.autor.nome,
        autorCargo: pt(a.autor.cargo),
        publicadoEm: new Date(a.publicadoEm),
        tempoLeituraMin: a.tempoLeituraMin,
        heroImageUrl: a.hero?.src ?? null,
        heroImageAlt: a.hero ? pt(a.hero.alt) : undefined,
        destaque: a.destaque ?? false,
        content: { pt: a.sections, en: null } as unknown as object,
        ctaContextual: a.ctaContextual
          ? ({
              title: pt(a.ctaContextual.title),
              description: pt(a.ctaContextual.description),
              label: pt(a.ctaContextual.label),
              href: a.ctaContextual.href,
            } as unknown as object)
          : undefined,
        published: true,
      },
      update: {
        title: pt(a.title),
        excerpt: pt(a.excerpt),
        categoriaSlug: a.categoria,
        tags: a.tags,
        autorNome: a.autor.nome,
        autorCargo: pt(a.autor.cargo),
        publicadoEm: new Date(a.publicadoEm),
        tempoLeituraMin: a.tempoLeituraMin,
        heroImageUrl: a.hero?.src ?? null,
        heroImageAlt: a.hero ? pt(a.hero.alt) : undefined,
        destaque: a.destaque ?? false,
        content: { pt: a.sections, en: null } as unknown as object,
        ctaContextual: a.ctaContextual
          ? ({
              title: pt(a.ctaContextual.title),
              description: pt(a.ctaContextual.description),
              label: pt(a.ctaContextual.label),
              href: a.ctaContextual.href,
            } as unknown as object)
          : undefined,
      },
    });
  }
  console.log(`✓ ${sourceArticles.length} artigos inseridos.`);
}

type SourceArticle = {
  slug: string;
  title: string;
  excerpt: string;
  categoria: string;
  tags: string[];
  autor: { nome: string; cargo: string };
  publicadoEm: string;
  tempoLeituraMin: number;
  hero?: { src: string; alt: string };
  destaque?: boolean;
  sections: unknown[];
  ctaContextual?: {
    title: string;
    description: string;
    label: string;
    href: string;
  };
};

async function main() {
  console.log("→ Iniciando seed do banco Inova...\n");
  await seedAdmin();
  await seedSiteSettings();
  await seedPageMetadata();
  await seedCalculatorConfig();
  await seedSectors();
  await seedGlossary();
  await seedCases();
  await seedArticles();
  console.log("\n✅ Seed finalizado com sucesso!");
}

main()
  .catch((err) => {
    console.error("❌ Erro no seed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
