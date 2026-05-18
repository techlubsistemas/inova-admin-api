// Script one-shot: corrige heroImageUrl/heroImageAlt no banco.
// O seed populou com placeholders genéricos (/01.png..04.png) em vez das
// imagens reais que estão em inova-institutional/public/{cases,industries,blog}/.
// Roda assim:  npx tsx scripts/fix-image-urls.ts
// É idempotente — pode rodar quantas vezes quiser.

import { prisma } from "../src/lib/prisma.js";

type Pair = { url: string; alt: string };

const cases: Record<string, Pair> = {
  "papel-celulose-redutor-73": {
    url: "/cases/papel-celulose.jpeg",
    alt: "Planta de celulose monitorada pela Inova",
  },
  "mineracao-britador-mancal": {
    url: "/cases/mineracao.jpeg",
    alt: "Britador de minério com mancais monitorados",
  },
  "cimento-forno-rotativo-iso": {
    url: "/cases/cimento.jpeg",
    alt: "Forno rotativo de cimento e redutor principal",
  },
};

const sectors: Record<string, string> = {
  mineracao: "/industries/mineracao.jpeg",
  "papel-celulose": "/industries/papel-celulose.jpeg",
  cimento: "/industries/cimento.jpeg",
  alimentos: "/industries/alimentos.jpeg",
  siderurgia: "/industries/siderurgia.jpeg",
  "geracao-de-energia": "/industries/energia.jpeg",
};

const articles: Record<string, Pair> = {
  "auditoria-programa-lubrificacao": {
    url: "/blog/auditoria-programa.jpeg",
    alt: "Auditoria técnica em planta industrial",
  },
  "como-interpretar-ferrografia": {
    url: "/blog/ferrografia.jpeg",
    alt: "Ferrografia analítica em microscópio",
  },
  "consumo-lubrificante-30-porcento-maior": {
    url: "/blog/consumo-30-porcento.jpeg",
    alt: "Estoque de lubrificantes industriais",
  },
  "digitalizacao-manutencao-industria-40": {
    url: "/blog/industria-40.jpeg",
    alt: "Indústria 4.0 e manutenção digital",
  },
  "esg-gestao-lubrificantes-industria": {
    url: "/blog/esg-lubrificantes.jpeg",
    alt: "Sustentabilidade e gestão ambiental industrial",
  },
  "iso-4406-explicada": {
    url: "/blog/iso-4406.jpeg",
    alt: "Análise de contaminação ISO 4406",
  },
  "oee-confiabilidade-lubrificacao": {
    url: "/blog/oee-lubrificacao.jpeg",
    alt: "Painel OEE em chão de fábrica",
  },
  "roadmap-reativa-preditiva-18-meses": {
    url: "/blog/roadmap-18-meses.jpeg",
    alt: "Roadmap de transformação industrial",
  },
  "roi-manutencao-preditiva-board": {
    url: "/blog/roi-preditiva.jpeg",
    alt: "Reunião de board industrial",
  },
  "seguros-industriais-confiabilidade": {
    url: "/blog/seguros-industriais.jpeg",
    alt: "Análise de risco industrial e seguros",
  },
  "sete-kpis-lubrificacao-diretor": {
    url: "/blog/7-kpis.jpeg",
    alt: "Dashboard executivo de manutenção",
  },
  "tco-ativos-rotativos-lubrificacao": {
    url: "/blog/tco-rotativos.jpeg",
    alt: "Análise de TCO em ativo industrial",
  },
  "viscosidade-astm-vs-iso-vg": {
    url: "/blog/viscosidade.jpeg",
    alt: "Especificação de viscosidade em laboratório",
  },
};

async function main() {
  let casesUpdated = 0;
  for (const [slug, { url, alt }] of Object.entries(cases)) {
    const r = await prisma.case.updateMany({
      where: { slug },
      data: { heroImageUrl: url, heroImageAlt: { pt: alt, en: null } },
    });
    if (r.count > 0) casesUpdated += r.count;
  }
  console.log(`✓ Cases atualizados: ${casesUpdated}`);

  let sectorsUpdated = 0;
  for (const [slug, url] of Object.entries(sectors)) {
    const r = await prisma.sector.updateMany({
      where: { slug },
      data: { heroImageUrl: url },
    });
    if (r.count > 0) sectorsUpdated += r.count;
  }
  console.log(`✓ Setores atualizados: ${sectorsUpdated}`);

  let articlesUpdated = 0;
  for (const [slug, { url, alt }] of Object.entries(articles)) {
    const r = await prisma.article.updateMany({
      where: { slug },
      data: { heroImageUrl: url, heroImageAlt: { pt: alt, en: null } },
    });
    if (r.count > 0) articlesUpdated += r.count;
  }
  console.log(`✓ Artigos atualizados: ${articlesUpdated}`);
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
