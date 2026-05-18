// Cases — extraídos de src/content/cases/index.ts.

import { pt } from "./taxonomy.js";

export const casesSeed = [
  {
    slug: "papel-celulose-redutor-73",
    clienteAnonimo: pt("Planta de Celulose · Sul do país"),
    setorSlug: "papel-celulose",
    equipamentoSlug: "redutor",
    problemaSlug: "contaminacao",
    ano: "2024",
    duracao: pt("12 meses"),
    resumo: pt(
      "Reescrita completa do programa de lubrificação em planta de celulose com 312 redutores monitorados. Aumento de 73% no desempenho econômico em 12 meses.",
    ),
    heroImageUrl: "/04.png",
    heroImageAlt: pt("Planta de celulose monitorada pela Inova"),
    desafio: {
      pt: [
        "Programa de lubrificação fragmentado entre 4 áreas operacionais, sem padronização de óleos nem procedimentos.",
        "Histórico de 18 paradas não programadas em redutores críticos nos últimos 12 meses, com custo médio de R$ 47 mil por evento.",
        "Estoque de 23 SKUs diferentes de lubrificantes, com 31% do volume parado por mais de 18 meses.",
        "Equipe de manutenção sem certificação ICML e sem rotina de análise de óleo em uso.",
      ],
      en: null,
    },
    diagnostico: {
      pt: [
        "Auditoria completa do programa atual com mapeamento por criticidade ABC dos 312 redutores.",
        "Coleta de amostras de 89 pontos críticos com ferrografia analítica e contagem de partículas ISO 4406.",
        "Identificação de contaminação por particulado em 41% das amostras (ISO acima de 22/20/17).",
        "Detecção de oxidação avançada em óleos de redutores expostos a temperatura constante acima de 75°C.",
      ],
      en: null,
    },
    solucao: {
      pt: [
        "Padronização do parque para 6 SKUs de lubrificantes (de 23 originais), reduzindo complexidade operacional.",
        "Implantação de etiquetagem por cor e código nos pontos de lubrificação.",
        "Onboarding do Inov.IA com alertas preditivos em 47 ativos de criticidade A.",
        "Treinamento MLT-I para 12 operadores e MLA-I para 3 técnicos de confiabilidade.",
        "Rotina trimestral de análise de óleo com plano de ação por criticidade.",
      ],
      en: null,
    },
    kpis: [
      {
        label: pt("Paradas não programadas"),
        before: "18/ano",
        after: "5/ano",
        delta: "-72%",
        tone: "positive",
      },
      {
        label: pt("Consumo de lubrificante"),
        before: "100%",
        after: "58%",
        delta: "-42%",
        tone: "positive",
      },
      {
        label: pt("MTBF de redutores críticos"),
        before: "6,2 meses",
        after: "14,8 meses",
        delta: "+139%",
        tone: "positive",
      },
      {
        label: pt("Custo de manutenção corretiva"),
        before: "R$ 1,2M",
        after: "R$ 320K",
        delta: "-73%",
        tone: "positive",
      },
    ],
    depoimento: {
      quote: pt(
        "A diferença não foi só técnica. Foi cultural. A Inova entrou em campo, treinou nosso pessoal e deixou um programa que continua rodando sem dependência de consultoria contínua.",
      ),
      autor: "Gerente de Confiabilidade",
      cargo: pt("Cliente · Planta de Celulose"),
    },
    displayOrder: 0,
  },
  {
    slug: "mineracao-britador-mancal",
    clienteAnonimo: pt("Mina de minério de ferro · Sudeste"),
    setorSlug: "mineracao",
    equipamentoSlug: "mancal",
    problemaSlug: "desgaste",
    ano: "2023",
    duracao: pt("9 meses"),
    resumo: pt(
      "Mancais de britadores primários com falhas recorrentes a cada 7 meses. Diagnóstico identificou seleção incorreta de graxa e regime de lubrificação inadequado.",
    ),
    heroImageUrl: "/01.png",
    heroImageAlt: pt("Britador de minério com mancais monitorados"),
    desafio: {
      pt: [
        "4 britadores primários com histórico de falha em mancais a cada 6–8 meses.",
        "Custo médio de R$ 380 mil por troca, incluindo lucro cessante de 14 horas de parada.",
        "Equipe trocava a graxa por intuição, sem análise prévia.",
        "Pressão para resolver antes da auditoria ISO 55001 prevista para o ano seguinte.",
      ],
      en: null,
    },
    diagnostico: {
      pt: [
        "Análise de graxa coletada nos 4 mancais com ferrografia + espectrometria.",
        "Identificação de altos teores de ferro e contaminação por sílica em todas as amostras.",
        "Revisão do regime de lubrificação: frequência insuficiente para a carga de impacto operacional.",
        "Constatação de que a graxa especificada não tinha resistência adequada à pressão extrema (EP).",
      ],
      en: null,
    },
    solucao: {
      pt: [
        "Troca da graxa por uma sintética com aditivo EP de maior viscosidade base.",
        "Implementação de pistolas dosadoras automáticas com programação por horímetro.",
        "Análise quinzenal de graxa nos 3 primeiros meses, depois mensal.",
        "Treinamento focado de 5 operadores em coleta correta de amostra de graxa.",
      ],
      en: null,
    },
    kpis: [
      {
        label: pt("MTBF dos mancais"),
        before: "7 meses",
        after: "22 meses",
        delta: "+214%",
        tone: "positive",
      },
      {
        label: pt("Custo anual em mancais"),
        before: "R$ 2,1M",
        after: "R$ 420K",
        delta: "-80%",
        tone: "positive",
      },
      {
        label: pt("Horas de parada/ano"),
        before: "56h",
        after: "8h",
        delta: "-86%",
        tone: "positive",
      },
    ],
    depoimento: {
      quote: pt(
        "A gente trocava graxa porque sempre tinha sido assim. A Inova mostrou em planilha que a graxa errada custava R$ 1,7 milhão por ano. Foi quando o diretor liberou o investimento na hora.",
      ),
      autor: "Coordenador de Manutenção",
      cargo: pt("Cliente · Mineração"),
    },
    displayOrder: 1,
  },
  {
    slug: "cimento-forno-rotativo-iso",
    clienteAnonimo: pt("Fábrica de cimento · Nordeste"),
    setorSlug: "cimento",
    equipamentoSlug: "redutor",
    problemaSlug: "oxidacao",
    ano: "2024",
    duracao: pt("6 meses"),
    resumo: pt(
      "Forno rotativo de cimento com oxidação acelerada do óleo do redutor principal. Redesign térmico e troca para óleo sintético de alta estabilidade.",
    ),
    heroImageUrl: "/02.png",
    heroImageAlt: pt("Forno rotativo de cimento e redutor principal"),
    desafio: {
      pt: [
        "Redutor principal do forno rotativo com troca de óleo a cada 4 meses (vida útil esperada: 18 meses).",
        "Custo de R$ 95 mil por troca incluindo descarte de óleo contaminado.",
        "Temperatura do banho de óleo operando constantemente acima de 92°C.",
        "Risco de quebra catastrófica do redutor (custo estimado de R$ 8 milhões em substituição + parada).",
      ],
      en: null,
    },
    diagnostico: {
      pt: [
        "Análise FTIR do óleo coletado mostrou oxidação avançada (>0,8 abs).",
        "Termografia identificou pontos de calor no carter do redutor sem dissipação adequada.",
        "Óleo mineral em uso não suportava a temperatura média operacional.",
        "Sistema de resfriamento subdimensionado para a carga real do equipamento.",
      ],
      en: null,
    },
    solucao: {
      pt: [
        "Troca do óleo mineral por sintético PAO ISO VG 320 com TBN elevado.",
        "Instalação de trocador de calor adicional no circuito de óleo.",
        "Monitoramento contínuo de temperatura via Inov.IA com alerta em 85°C.",
        "Análise mensal de óleo no primeiro ano, trimestral depois.",
      ],
      en: null,
    },
    kpis: [
      {
        label: pt("Vida útil do óleo"),
        before: "4 meses",
        after: "16 meses",
        delta: "+300%",
        tone: "positive",
      },
      {
        label: pt("Temperatura média operacional"),
        before: "92°C",
        after: "78°C",
        delta: "-15%",
        tone: "positive",
      },
      {
        label: pt("Custo anual de óleo"),
        before: "R$ 285K",
        after: "R$ 71K",
        delta: "-75%",
        tone: "positive",
      },
    ],
    depoimento: null,
    displayOrder: 2,
  },
];
