// Configuração da calculadora — espelha src/lib/calculator.ts atual.
// Após o seed, isso vira CalculatorConfig editável no admin.

import { pt } from "./taxonomy.js";

export const calculatorMultipliers = {
  mineracao: { lossFactor: 1.35, mtbfTarget: 18 },
  "papel-celulose": { lossFactor: 1.2, mtbfTarget: 15 },
  cimento: { lossFactor: 1.25, mtbfTarget: 16 },
  alimentos: { lossFactor: 1.05, mtbfTarget: 14 },
  siderurgia: { lossFactor: 1.4, mtbfTarget: 17 },
  "geracao-de-energia": { lossFactor: 1.3, mtbfTarget: 20 },
};

export const calculatorContaminationMultipliers = {
  baixa: 0.85,
  media: 1.0,
  alta: 1.25,
  critica: 1.55,
};

export const calculatorGenericDefaults = {
  ativosCriticos: 15,
  horasAnoOperacao: 8000,
  mtbfMeses: 8,
  custoParadaHora: 35000,
  consumoLubrificanteAno: 15000,
  nivelContaminacao: "media",
};

export const calculatorDefaults = {
  mineracao: {
    ativosCriticos: 25,
    horasAnoOperacao: 8500,
    mtbfMeses: 6,
    custoParadaHora: 80000,
    consumoLubrificanteAno: 35000,
    nivelContaminacao: "alta",
  },
  "papel-celulose": {
    ativosCriticos: 40,
    horasAnoOperacao: 8500,
    mtbfMeses: 9,
    custoParadaHora: 60000,
    consumoLubrificanteAno: 20000,
    nivelContaminacao: "media",
  },
  cimento: {
    ativosCriticos: 20,
    horasAnoOperacao: 8200,
    mtbfMeses: 7,
    custoParadaHora: 45000,
    consumoLubrificanteAno: 18000,
    nivelContaminacao: "alta",
  },
  alimentos: {
    ativosCriticos: 18,
    horasAnoOperacao: 7500,
    mtbfMeses: 11,
    custoParadaHora: 22000,
    consumoLubrificanteAno: 8000,
    nivelContaminacao: "media",
  },
  siderurgia: {
    ativosCriticos: 30,
    horasAnoOperacao: 8500,
    mtbfMeses: 6,
    custoParadaHora: 75000,
    consumoLubrificanteAno: 28000,
    nivelContaminacao: "alta",
  },
  "geracao-de-energia": {
    ativosCriticos: 12,
    horasAnoOperacao: 8700,
    mtbfMeses: 14,
    custoParadaHora: 180000,
    consumoLubrificanteAno: 10000,
    nivelContaminacao: "baixa",
  },
};

// Textos da UI da calculadora — admin edita pelo painel.
export const calculatorCopy = {
  steps: [
    pt("Setor de atuação"),
    pt("Perfil operacional"),
    pt("Confiabilidade atual (MTBF)"),
    pt("Custo de parada"),
    pt("Consumo de lubrificante"),
    pt("Preview do resultado"),
    pt("Seus dados"),
    pt("Resultado completo"),
  ],
  gateTitle: pt("Para ver seu diagnóstico completo"),
  gateSubtitle: pt(
    "Em até 1 dia útil, um engenheiro Inova analisa seus números e envia o relatório.",
  ),
  resultTitle: pt("Sua perda anual estimada"),
  resultSubtitle: pt(
    "Diagnóstico baseado em benchmarks setoriais e nos números que você informou.",
  ),
  ctaWhatsapp: pt("Falar com um especialista"),
};
