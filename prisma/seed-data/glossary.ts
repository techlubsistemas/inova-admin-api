// Glossário — extraído de src/content/glossario/index.ts.

import { pt } from "./taxonomy.js";

export const glossarySeed = [
  {
    slug: "iso-4406",
    termo: pt("ISO 4406"),
    sigla: null,
    categoriaSlug: "norma",
    definicaoCurta: pt(
      "Norma internacional que padroniza a contagem de partículas sólidas em fluidos lubrificantes, expressando o resultado em um código de 3 números.",
    ),
    definicaoLonga: {
      pt: [
        "ISO 4406:2021 é a versão atual da norma que define como expressar o nível de contaminação por partículas sólidas em fluidos hidráulicos e lubrificantes.",
        "O resultado é apresentado como três índices separados por barra (ex: 19/17/14), representando respectivamente a quantidade de partículas ≥ 4 µm(c), ≥ 6 µm(c) e ≥ 14 µm(c) por mililitro.",
        "Cada incremento de 1 ponto no índice representa aproximadamente o dobro da quantidade de partículas, em escala logarítmica de base 2.",
        "É a referência mundial para especificar limites de contaminação aceitáveis em equipamentos industriais.",
      ],
      en: null,
    },
    termosRelacionados: ["contagem-particulas", "ferrografia", "filtragem"],
  },
  {
    slug: "ferrografia",
    termo: pt("Ferrografia analítica"),
    sigla: null,
    categoriaSlug: "tecnica",
    definicaoCurta: pt(
      "Técnica laboratorial que separa partículas metálicas suspensas no óleo por tamanho e densidade, permitindo classificação morfológica em microscópio.",
    ),
    definicaoLonga: {
      pt: [
        "Desenvolvida nos anos 70 pela equipe do Vernon Westcott, a ferrografia analítica é o método mais sensível disponível para diagnosticar mecanismos de desgaste em equipamentos.",
        "A amostra de óleo é passada sobre uma lâmina inclinada em campo magnético, depositando partículas ferromagnéticas em ordem de tamanho.",
        "A análise por microscópio bicromático permite identificar 5 tipos morfológicos principais: rubbing wear, cutting wear, fadiga (esferas), severe sliding e oxidação.",
        "É indicada para ativos de criticidade A, onde a falha tem alto custo de parada ou risco de segurança.",
      ],
      en: null,
    },
    termosRelacionados: ["analise-oleo", "rubbing-wear", "mtbf"],
  },
  {
    slug: "mlt",
    termo: pt("Machinery Lubrication Technician"),
    sigla: "MLT",
    categoriaSlug: "certificacao",
    definicaoCurta: pt(
      "Certificação internacional da ICML para técnicos de lubrificação industrial. Existe nos níveis MLT-I e MLT-II.",
    ),
    definicaoLonga: {
      pt: [
        "Machinery Lubrication Technician (MLT) é uma das certificações mais reconhecidas no mundo para profissionais que executam lubrificação em campo.",
        "O MLT-I cobre fundamentos: tipos de lubrificantes, técnicas de aplicação, manuseio e armazenamento, troca e contaminação.",
        "O MLT-II é mais avançado e exige experiência em campo, abordando seleção de lubrificantes, análise de óleo, programa de lubrificação e gestão de estoques.",
        "É emitida pelo International Council for Machinery Lubrication (ICML), com sede nos EUA.",
      ],
      en: null,
    },
    termosRelacionados: ["mla", "lcs", "icml"],
  },
  {
    slug: "mla",
    termo: pt("Machine Lubricant Analyst"),
    sigla: "MLA",
    categoriaSlug: "certificacao",
    definicaoCurta: pt(
      "Certificação ICML para profissionais que interpretam laudos de análise de óleo e tomam decisão técnica baseada nos resultados.",
    ),
    definicaoLonga: {
      pt: [
        "Machine Lubricant Analyst (MLA) certifica a capacidade de leitura crítica de laudos de análise de óleo e correlação dos resultados com o estado do equipamento.",
        "Os 3 níveis (MLA-I, II e III) cobrem progressivamente: noções de manutenção preditiva, técnicas de ensaio, montagem de programa, e estatística aplicada a tendência.",
        "É diferente do MLT: enquanto o MLT é focado em quem aplica o lubrificante, o MLA é para quem interpreta os dados.",
        "Empresas de classe mundial exigem MLA-II ou III em seus engenheiros de confiabilidade dedicados à lubrificação.",
      ],
      en: null,
    },
    termosRelacionados: ["mlt", "analise-oleo", "ferrografia"],
  },
  {
    slug: "lcs",
    termo: pt("Laboratory Lubricant Specialist"),
    sigla: "LCS",
    categoriaSlug: "certificacao",
    definicaoCurta: pt(
      "Certificação ICML para profissionais de laboratório responsáveis por executar ensaios físico-químicos em lubrificantes.",
    ),
    definicaoLonga: {
      pt: [
        "Laboratory Lubricant Specialist (LCS) certifica conhecimento técnico em métodos de ensaio padronizados pela ASTM e ISO.",
        "Cobre viscosidade, número de neutralização, contagem de partículas, espectrometria, ferrografia e ensaios específicos como Karl Fischer e RPVOT.",
        "Profissional certificado pode emitir laudos com validade técnica reconhecida internacionalmente.",
      ],
      en: null,
    },
    termosRelacionados: ["mla", "icml", "rpvot"],
  },
  {
    slug: "rpvot",
    termo: pt("Rotating Pressure Vessel Oxidation Test"),
    sigla: "RPVOT",
    categoriaSlug: "tecnica",
    definicaoCurta: pt(
      "Ensaio ASTM D2272 que mede a estabilidade à oxidação de óleos turbinares e industriais, expressando o resultado em minutos.",
    ),
    definicaoLonga: {
      pt: [
        "RPVOT submete uma amostra de óleo a oxigênio puro pressurizado, água destilada e catalisador de cobre, sob agitação a 150°C.",
        "Mede o tempo (em minutos) até a queda de 25,4 psi na pressão de oxigênio, indicando o consumo dos aditivos antioxidantes.",
        "É a métrica padrão para acompanhar a vida útil residual de óleos turbinares — quando o RPVOT cai abaixo de 25% do valor original, é momento de planejar a troca.",
      ],
      en: null,
    },
    termosRelacionados: ["analise-oleo", "oxidacao", "turbina"],
  },
  {
    slug: "viscosidade",
    termo: pt("Viscosidade cinemática"),
    sigla: null,
    categoriaSlug: "medicao",
    definicaoCurta: pt(
      "Propriedade que mede a resistência ao escoamento de um fluido sob ação da gravidade, expressa em centistokes (cSt) na temperatura de referência.",
    ),
    definicaoLonga: {
      pt: [
        "A viscosidade cinemática é determinada pelo ensaio ASTM D445, em viscosímetros capilares calibrados.",
        "É medida tipicamente a 40°C e 100°C, e a relação entre as duas dá origem ao Índice de Viscosidade (VI).",
        "É a propriedade mais importante de um lubrificante: dela depende a formação do filme hidrodinâmico que separa as superfícies metálicas em movimento.",
        "Sistemas de classificação como ISO VG e SAE são derivados desta medição.",
      ],
      en: null,
    },
    termosRelacionados: ["iso-vg", "indice-viscosidade"],
  },
  {
    slug: "iso-vg",
    termo: pt("ISO VG (Viscosity Grade)"),
    sigla: null,
    categoriaSlug: "norma",
    definicaoCurta: pt(
      "Sistema internacional de classificação de viscosidade para óleos industriais, baseado na viscosidade cinemática a 40°C em cSt.",
    ),
    definicaoLonga: {
      pt: [
        "ISO VG (Viscosity Grade) é a classificação padrão da indústria, definida na norma ISO 3448.",
        "Cada grau representa a viscosidade média de uma faixa de ±10% — por exemplo, ISO VG 100 cobre óleos com viscosidade entre 90 e 110 cSt a 40°C.",
        "A escala vai de ISO VG 2 (muito fluido) até ISO VG 1500 (muito viscoso).",
        "Não confundir com SAE (automotivo) ou AGMA (engrenagens) — embora existam tabelas de conversão aproximada entre os sistemas.",
      ],
      en: null,
    },
    termosRelacionados: ["viscosidade", "indice-viscosidade"],
  },
  {
    slug: "indice-viscosidade",
    termo: pt("Índice de viscosidade"),
    sigla: "VI",
    categoriaSlug: "medicao",
    definicaoCurta: pt(
      "Número que indica o quanto a viscosidade de um óleo varia com a temperatura. Quanto maior o VI, mais estável o óleo em diferentes temperaturas.",
    ),
    definicaoLonga: {
      pt: [
        "Calculado pelo método ASTM D2270 a partir das viscosidades cinemáticas a 40°C e 100°C.",
        "Óleos minerais convencionais ficam entre VI 90–110. Óleos hidrocrackeados ou semi-sintéticos chegam a VI 130. Sintéticos PAO atingem VI 140–160.",
        "Em equipamentos com grande variação térmica (motores, hidráulicos móveis, fornos), VI alto é determinante para a vida útil.",
      ],
      en: null,
    },
    termosRelacionados: ["viscosidade", "iso-vg"],
  },
  {
    slug: "mtbf",
    termo: pt("Mean Time Between Failures"),
    sigla: "MTBF",
    categoriaSlug: "medicao",
    definicaoCurta: pt(
      "Tempo médio entre falhas consecutivas de um equipamento. Métrica central de confiabilidade industrial.",
    ),
    definicaoLonga: {
      pt: [
        "MTBF é calculado dividindo o tempo total de operação pelo número de falhas registradas no período.",
        "É a métrica usada para medir a eficácia de programas de manutenção preditiva — quando o MTBF aumenta, o programa está funcionando.",
        "Diferente de MTTR (Mean Time To Repair), que mede o tempo médio para restaurar a operação após a falha.",
        "Em ativos de criticidade A, qualquer ganho percentual de MTBF se traduz em milhões em manutenção corretiva evitada.",
      ],
      en: null,
    },
    termosRelacionados: ["mttr", "fmea", "rcm"],
  },
  {
    slug: "fmea",
    termo: pt("Failure Mode and Effects Analysis"),
    sigla: "FMEA",
    categoriaSlug: "tecnica",
    definicaoCurta: pt(
      "Metodologia sistemática para identificar modos de falha de um equipamento, suas causas, efeitos e severidade.",
    ),
    definicaoLonga: {
      pt: [
        "FMEA é uma análise estruturada que mapeia, para cada componente de um sistema, qual modo de falha pode ocorrer, qual a causa raiz, qual o efeito na operação, e qual a severidade, ocorrência e detecção.",
        "Permite calcular um índice RPN (Risk Priority Number) que prioriza intervenções por criticidade.",
        "Em lubrificação, é especialmente útil para mapear modos de falha relacionados a contaminação, viscosidade inadequada, oxidação e starvation.",
      ],
      en: null,
    },
    termosRelacionados: ["rcm", "mtbf", "abc"],
  },
  {
    slug: "rcm",
    termo: pt("Reliability Centered Maintenance"),
    sigla: "RCM",
    categoriaSlug: "tecnica",
    definicaoCurta: pt(
      "Metodologia para definir a estratégia de manutenção de cada ativo com base na sua função, modos de falha e consequências.",
    ),
    definicaoLonga: {
      pt: [
        "RCM é uma metodologia desenvolvida originalmente para a aviação comercial e formalizada na norma SAE JA1011.",
        "Parte da premissa de que nem todo equipamento precisa do mesmo tipo de manutenção: alguns devem ser preditivos, outros preventivos, outros corretivos planejados.",
        "Para cada ativo, faz 7 perguntas para definir a melhor estratégia: o que ele faz? como pode falhar? o que causa a falha? o que acontece quando falha? a falha importa? o que pode ser feito proativamente? e o que fazer se não houver estratégia proativa?",
      ],
      en: null,
    },
    termosRelacionados: ["fmea", "mtbf"],
  },
];
