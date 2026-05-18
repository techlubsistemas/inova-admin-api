// Setores — extraídos de src/content/setores/index.ts.

import { pt } from "./taxonomy.js";

export const sectorsSeed = [
  {
    slug: "mineracao",
    nome: pt("Mineração"),
    tagline: pt("Onde a graxa errada custa R$ 380 mil por troca de mancal."),
    descricao: pt(
      "Plantas de mineração operam em ambiente abrasivo, com carga de impacto extrema e baixa tolerância a parada não programada. A lubrificação é a primeira linha de defesa contra falha catastrófica em britadores, moinhos, transportadores e correias.",
    ),
    heroImageUrl: "/01.png",
    equipamentosTipicos: [
      {
        nome: pt("Britadores primários e secundários"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Graxa EP sintética com aditivo anti-impacto"),
      },
      {
        nome: pt("Moinhos SAG e de bolas"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo ISO VG 320–460 + sistema de circulação"),
      },
      {
        nome: pt("Transportadores de correia"),
        criticidade: pt("Alta (B)"),
        lubrificacao: pt("Graxa de cálcio sulfonado para ambiente úmido"),
      },
      {
        nome: pt("Caminhões fora de estrada"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo de motor + transmissão + hidráulico móvel"),
      },
    ],
    problemasComuns: [
      {
        titulo: pt("Contaminação por sílica e particulado"),
        descricao: pt(
          "Ambiente operacional gera contaminação contínua. Sem programa de filtragem em paralelo, partículas abrasivas reduzem vida útil dos rolamentos em até 70%.",
        ),
      },
      {
        titulo: pt("Subdimensionamento de viscosidade EP"),
        descricao: pt(
          "Cargas de impacto exigem graxas com pacote EP robusto. Especificação genérica leva a desgaste prematuro de mancais de britador.",
        ),
      },
      {
        titulo: pt("Frequência inadequada de relubrificação"),
        descricao: pt(
          "Operadores aplicam graxa por horímetro genérico. Sem dosagem por horímetro real do equipamento, há ou superlubrificação (vazamento) ou subutilização (starvation).",
        ),
      },
    ],
    regulamentacao: [
      {
        norma: "NR-22",
        descricao: pt(
          "Norma Regulamentadora de Segurança e Saúde Ocupacional na Mineração — exige procedimentos formais de lubrificação em equipamentos críticos.",
        ),
      },
      {
        norma: "ISO 14224",
        descricao: pt(
          "Coleta de dados de confiabilidade e manutenção de equipamentos — base para o programa de RCM.",
        ),
      },
      {
        norma: "ANP 130/2010",
        descricao: pt(
          "Regulamentação técnica para lubrificantes e suas embalagens, controle de qualidade e rastreabilidade.",
        ),
      },
    ],
    faqs: [
      {
        pergunta: pt("Qual a economia típica para uma planta de mineração?"),
        resposta: pt(
          "Em nossos cases, plantas de mineração economizam entre R$ 1,5 milhão e R$ 4 milhões por ano após implantação do programa Inova, especialmente por aumento de MTBF em mancais de britador e moinhos.",
        ),
      },
    ],
    displayOrder: 0,
  },
  {
    slug: "papel-celulose",
    nome: pt("Papel & Celulose"),
    tagline: pt(
      "Onde 312 redutores monitorados viraram +73% de desempenho econômico.",
    ),
    descricao: pt(
      "Plantas de celulose operam 24/7 com alto valor agregado por hora-máquina. Parada não programada em digestor, secagem ou prensa pode custar R$ 500 mil/h. Lubrificação correta é diferencial competitivo direto.",
    ),
    heroImageUrl: "/02.png",
    equipamentosTipicos: [
      {
        nome: pt("Redutores de máquina de papel"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo de engrenagem industrial ISO VG 320 sintético"),
      },
      {
        nome: pt("Calandras e prensas"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo com aditivo EP e proteção contra água"),
      },
      {
        nome: pt("Compressores de ar de processo"),
        criticidade: pt("Alta (B)"),
        lubrificacao: pt("Óleo sintético PAO ou éster para alta temperatura"),
      },
      {
        nome: pt("Bombas de polpa e químicos"),
        criticidade: pt("Alta (B)"),
        lubrificacao: pt("Graxa resistente a meio agressivo (Ca sulfonado)"),
      },
    ],
    problemasComuns: [
      {
        titulo: pt("Contaminação por água em redutores"),
        descricao: pt(
          "Ambiente de planta com vapor e umidade constante. Sem respiros adequados e procedimento de coleta, óleos atingem >2.000 ppm de água em meses.",
        ),
      },
      {
        titulo: pt("Programa fragmentado entre áreas"),
        descricao: pt(
          "Cada área operacional define sua própria especificação, resultando em 15–25 SKUs de óleo no estoque. Padronização reduz para 5–7 SKUs.",
        ),
      },
      {
        titulo: pt("Oxidação acelerada em zonas quentes"),
        descricao: pt(
          "Redutores próximos a secadores operam a 80–95°C constantes. Óleo mineral degrada em 3–6 meses se não houver troca para sintético.",
        ),
      },
    ],
    regulamentacao: [
      {
        norma: "NR-13",
        descricao: pt(
          "Caldeiras, vasos de pressão e tubulações — define inspeções periódicas que incluem análise de lubrificantes em equipamentos rotativos críticos.",
        ),
      },
      {
        norma: "ISO 4406",
        descricao: pt(
          "Contaminação por partículas — base para especificação de filtragem em sistemas hidráulicos e de lubrificação centralizada.",
        ),
      },
    ],
    faqs: null,
    displayOrder: 1,
  },
  {
    slug: "cimento",
    nome: pt("Cimento"),
    tagline: pt("Fornos rotativos a 92°C: onde óleo mineral dura 4 meses."),
    descricao: pt(
      "Plantas de cimento operam com altas temperaturas, particulado constante e equipamentos de grande porte. Forno rotativo, moinhos de cru e moinhos de cimento são os ativos onde a lubrificação faz mais diferença econômica.",
    ),
    heroImageUrl: "/03.png",
    equipamentosTipicos: [
      {
        nome: pt("Redutores de forno rotativo"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo sintético PAO ISO VG 320 com TBN elevado"),
      },
      {
        nome: pt("Moinhos de cru e cimento"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo de engrenagem industrial com aditivo EP"),
      },
      {
        nome: pt("Compressores de processo"),
        criticidade: pt("Alta (B)"),
        lubrificacao: pt("Óleo sintético resistente a alta temperatura"),
      },
    ],
    problemasComuns: [
      {
        titulo: pt("Oxidação acelerada por temperatura"),
        descricao: pt(
          "Banhos de óleo operam constantemente acima de 85°C. Sem sintético adequado, oxidação consome aditivos em meses.",
        ),
      },
      {
        titulo: pt("Contaminação por particulado de clínquer"),
        descricao: pt(
          "Sem vedação adequada e respiros com filtro de absorção de umidade, óleo de redutor atinge ISO 22/20/17 em ciclos curtos.",
        ),
      },
    ],
    regulamentacao: [
      {
        norma: "NR-13",
        descricao: pt(
          "Aplicada a caldeiras de aquecimento de óleo térmico e vasos de processo.",
        ),
      },
      {
        norma: "ABNT NBR 17505",
        descricao: pt(
          "Armazenamento e manuseio de líquidos inflamáveis — relevante para óleos lubrificantes em estoque.",
        ),
      },
    ],
    faqs: null,
    displayOrder: 2,
  },
  {
    slug: "alimentos",
    nome: pt("Alimentos & Bebidas"),
    tagline: pt(
      "Lubrificantes grau alimentício (H1, H2) com gestão técnica certificada.",
    ),
    descricao: pt(
      "Plantas de alimentos exigem lubrificantes registrados (NSF H1, H2, 3H) onde há contato incidental com produto. Gestão técnica deve combinar conformidade FSMA/ANVISA + confiabilidade de produção.",
    ),
    heroImageUrl: "/04.png",
    equipamentosTipicos: [
      {
        nome: pt("Linhas de envase"),
        criticidade: pt("Alta (B)"),
        lubrificacao: pt("Graxa H1 grau alimentício NLGI 2"),
      },
      {
        nome: pt("Misturadores e batedeiras industriais"),
        criticidade: pt("Alta (B)"),
        lubrificacao: pt("Óleo H1 sintético ISO VG 220"),
      },
      {
        nome: pt("Esteiras de transporte"),
        criticidade: pt("Média (C)"),
        lubrificacao: pt("Lubrificante seco ou H1 spray específico"),
      },
    ],
    problemasComuns: [
      {
        titulo: pt("Mistura inadvertida entre H1 e H2"),
        descricao: pt(
          "Sem segregação física e procedimento claro, óleo industrial H2 acaba em equipamento que exige H1, gerando risco de contaminação alimentar.",
        ),
      },
      {
        titulo: pt("Saneamento agressivo degradando lubrificante"),
        descricao: pt(
          "Limpeza CIP com soda cáustica e ácidos retira lubrificante das vedações. Sem programa de reposição, mancais operam em starvation.",
        ),
      },
    ],
    regulamentacao: [
      {
        norma: "NSF H1 / H2 / 3H",
        descricao: pt(
          "Registro internacional para lubrificantes com contato incidental ou direto com alimento.",
        ),
      },
      {
        norma: "RDC ANVISA 275",
        descricao: pt(
          "Boas Práticas de Fabricação para indústria alimentícia — aplicável a lubrificação em zona de processo.",
        ),
      },
      {
        norma: "FSMA",
        descricao: pt(
          "Food Safety Modernization Act (EUA) — exigido para plantas que exportam aos EUA.",
        ),
      },
    ],
    faqs: null,
    displayOrder: 3,
  },
  {
    slug: "siderurgia",
    nome: pt("Siderurgia"),
    tagline: pt(
      "Cargas de impacto extremas, temperatura, contaminação metálica.",
    ),
    descricao: pt(
      "Laminadores, fornos elétricos a arco, lingotamento contínuo: ambiente onde o lubrificante enfrenta cargas dinâmicas extremas, temperaturas elevadas e contaminação por partícula metálica e escória.",
    ),
    heroImageUrl: "/01.png",
    equipamentosTipicos: [
      {
        nome: pt("Laminadores a quente e a frio"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo de engrenagem industrial ISO VG 460 sintético"),
      },
      {
        nome: pt("Fornos elétricos a arco (FEA)"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Graxa de alta temperatura com aditivo EP"),
      },
      {
        nome: pt("Lingotamento contínuo"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Graxa resistente a água e alta temperatura"),
      },
    ],
    problemasComuns: [
      {
        titulo: pt("Falha por fadiga em rolamentos de laminador"),
        descricao: pt(
          "Cargas cíclicas e variáveis em rolamentos de cilindros geram fadiga subsuperficial. Detectável precocemente por ferrografia analítica (partículas esféricas).",
        ),
      },
      {
        titulo: pt("Contaminação por carepa de aço"),
        descricao: pt(
          "Particulado metálico ferromagnético na lubrificação acelera desgaste exponencialmente. Sistema de filtragem off-line + monitoramento ISO 4406 é mandatório.",
        ),
      },
    ],
    regulamentacao: [
      {
        norma: "ISO 14224",
        descricao: pt(
          "Coleta de dados de confiabilidade — usada como base para programa RCM em ativos críticos.",
        ),
      },
      {
        norma: "API 614",
        descricao: pt(
          "Sistemas de lubrificação para máquinas rotativas pesadas — referência para projetos novos.",
        ),
      },
    ],
    faqs: null,
    displayOrder: 4,
  },
  {
    slug: "geracao-de-energia",
    nome: pt("Geração de Energia"),
    tagline: pt("Turbinas e geradores onde 1 hora de parada custa R$ 200 mil."),
    descricao: pt(
      "Termelétricas, hidrelétricas e cogeração: lubrificação de turbinas a vapor, gás e hidráulicas é regulada por normas internacionais. A análise de óleo é parte da rotina de operação, não opcional.",
    ),
    heroImageUrl: "/02.png",
    equipamentosTipicos: [
      {
        nome: pt("Turbinas a vapor"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo turbinar com RPVOT > 2000 min"),
      },
      {
        nome: pt("Turbinas a gás"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo sintético éster de alta temperatura"),
      },
      {
        nome: pt("Turbinas hidráulicas (Francis/Kaplan)"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt("Óleo turbinar específico para mancal de escora"),
      },
      {
        nome: pt("Geradores e excitadores"),
        criticidade: pt("Crítica (A)"),
        lubrificacao: pt(
          "Graxa de rolamento elétrico (compatível com correntes parasitas)",
        ),
      },
    ],
    problemasComuns: [
      {
        titulo: pt("Varnish em sistemas de turbina"),
        descricao: pt(
          "Subprodutos da degradação do óleo se depositam em superfícies e válvulas, causando travamento e perda de eficiência. Monitoramento por MPC (Membrane Patch Colorimetry) é o método padrão.",
        ),
      },
      {
        titulo: pt("Fadiga de mancal por corrente elétrica"),
        descricao: pt(
          "Em geradores e VFD, correntes parasitas atravessam o rolamento e causam fluting (estrias). Requer graxa específica e isolação mecânica adequada.",
        ),
      },
    ],
    regulamentacao: [
      {
        norma: "ASTM D4378",
        descricao: pt(
          "Standard Practice for In-Service Monitoring of Mineral Turbine Oils — é a norma de referência mundial para análise de óleo turbinar.",
        ),
      },
      {
        norma: "ISO 11366",
        descricao: pt("Análise e seleção de óleos turbinares industriais."),
      },
      {
        norma: "ANEEL",
        descricao: pt(
          "Procedimentos de manutenção exigidos para usinas conectadas ao SIN, incluindo programa de análise de óleo.",
        ),
      },
    ],
    faqs: null,
    displayOrder: 5,
  },
];
