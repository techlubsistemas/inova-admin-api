// Site Settings — seções da home + footer + páginas legais.
// Valores extraídos dos componentes atuais do site institucional.

import { pt } from "./taxonomy.js";

export const siteSettingsSeed = [
  {
    key: "hero",
    value: {
      eyebrow: pt("Engenharia de Lubrificação Industrial"),
      title: pt("A revolução silenciosa da manutenção industrial."),
      titleHighlight: pt("silenciosa"),
      subtitle: pt(
        "Diagnóstico, monitoramento e inteligência artificial aplicados à lubrificação dos seus ativos. Descubra exatamente onde sua planta está perdendo dinheiro — e quanto.",
      ),
      backgroundImageUrl: "/heroBg02.png",
      ctas: [
        {
          label: pt("Calcular minhas perdas"),
          href: "/calculadora",
          variant: "primary",
        },
        { label: pt("Ver cases reais"), href: "/cases", variant: "secondary" },
      ],
      stats: [
        { value: "+73%", label: pt("Desempenho econômico") },
        { value: "20+", label: pt("Anos de campo") },
        { value: "ISO", label: pt("Padrões 4406 / 14224") },
        { value: "24/7", label: pt("Monitoramento Inov.IA") },
      ],
    },
  },
  {
    key: "authority",
    value: {
      eyebrow: pt("A autoridade Inova"),
      title: pt("Engenharia técnica de campo, não consultoria de slide."),
      titleHighlight: pt("não consultoria de slide"),
      description: pt(
        "A Inova nasceu dentro da indústria. Cada protocolo, cada modelo de IA e cada decisão de programa foi calibrado em planta real — com equipes de manutenção, paradas reais e custos reais.",
      ),
      portraitImageUrl: "/about.png",
      portraitName: pt("Especialista responsável técnico"),
      portraitRole: pt("Engenheiro de Lubrificação · Certificação ICML"),
      pillars: [
        {
          icon: "ShieldCheck",
          label: pt("Conformidade técnica"),
          description: pt("ISO 4406, ISO 14224, NBR 17505 aplicadas em campo."),
        },
        {
          icon: "Beaker",
          label: pt("Laboratório próprio"),
          description: pt(
            "Ensaios de ferrografia, viscosidade e contaminação.",
          ),
        },
        {
          icon: "Gauge",
          label: pt("Engenharia de confiabilidade"),
          description: pt(
            "FMEA, RCM e análise de causa raiz aplicada a ativos.",
          ),
        },
        {
          icon: "BookOpen",
          label: pt("Formação contínua"),
          description: pt("MLT, MLA e LCS internacionais reconhecidas (ICML)."),
        },
        {
          icon: "Wrench",
          label: pt("Experiência operacional"),
          description: pt("Plantas de papel, mineração, cimento e alimentos."),
        },
        {
          icon: "Award",
          label: pt("Resultados auditados"),
          description: pt("Cases documentados com KPIs antes/depois."),
        },
      ],
      keyMetrics: [
        { value: "+20", suffix: "anos", label: pt("de experiência em campo") },
        {
          value: "+150",
          suffix: "plantas",
          label: pt("industriais atendidas"),
        },
        { value: "100%", suffix: null, label: pt("laudos com plano de ação") },
      ],
    },
  },
  {
    key: "team_partners",
    value: {
      eyebrow: pt("Confiança operacional"),
      title: pt("Plantas que já saíram do modo reativo."),
      partnersImageUrl: "/partners.png",
      partners: [],
    },
  },
  {
    key: "results",
    value: {
      eyebrow: pt("Caminhos"),
      title: pt("Três frentes integradas, um mesmo resultado."),
      cards: [
        {
          icon: "Brain",
          title: pt("Inov.IA · Plataforma com IA"),
          description: pt(
            "Plataforma própria que combina dados de campo, laudos e modelo preditivo. Alertas automáticos por ativo crítico.",
          ),
          bullets: [
            pt("Dashboards por ativo e por planta"),
            pt("Alertas preditivos por desvio de comportamento"),
            pt("Integração com seu CMMS existente"),
          ],
          ctaLabel: pt("Conheça a plataforma"),
          ctaHref: "/cases",
          imageUrl: "/computer.png",
        },
        {
          icon: "FlaskConical",
          title: pt("Análise de Lubrificantes"),
          description: pt(
            "Ensaios laboratoriais completos com interpretação por engenheiro certificado MLA. Não é só laudo — é decisão técnica.",
          ),
          bullets: [
            pt("Viscosidade, contaminação, ferrografia, espectrometria"),
            pt("Coleta orientada e rotina trimestral"),
            pt("Plano de ação por criticidade ABC"),
          ],
          ctaLabel: pt("Ver casos de análise"),
          ctaHref: "/cases",
          imageUrl: "/01.png",
        },
        {
          icon: "Stethoscope",
          title: pt("Diagnóstico de Programa"),
          description: pt(
            "Auditoria de 30 a 90 dias do seu programa atual com plano de transformação documentado e KPIs antes/depois.",
          ),
          bullets: [
            pt("Mapeamento de ativos por criticidade"),
            pt("Padronização de SKUs e procedimentos"),
            pt("Treinamento da equipe interna (MLT, MLA)"),
          ],
          ctaLabel: pt("Solicitar diagnóstico"),
          ctaHref: "/calculadora",
          imageUrl: "/03.png",
        },
      ],
    },
  },
  {
    key: "projects_highlight",
    value: {
      eyebrow: pt("Case em destaque"),
      title: pt("+73% de desempenho econômico em planta de celulose"),
      description: pt(
        "Reescrita completa do programa de lubrificação em 312 redutores monitorados. Resultado em 12 meses.",
      ),
      imageUrl: "/04.png",
      kpis: [
        {
          icon: "TrendingUp",
          value: "+73%",
          label: pt("Desempenho econômico"),
          description: pt("Versus baseline pré-programa"),
        },
        {
          icon: "TrendingDown",
          value: "-72%",
          label: pt("Paradas não programadas"),
          description: pt("De 18 para 5 por ano"),
        },
        {
          icon: "Zap",
          value: "+139%",
          label: pt("MTBF dos redutores críticos"),
          description: pt("De 6,2 para 14,8 meses"),
        },
      ],
      ctas: [
        {
          label: pt("Ler o case completo"),
          href: "/cases/papel-celulose-redutor-73",
          variant: "primary",
        },
        { label: pt("Ver todos os cases"), href: "/cases", variant: "ghost" },
      ],
    },
  },
  {
    key: "cta_cards",
    value: {
      eyebrow: pt("Como começar"),
      title: pt("Dois caminhos para a primeira conversa."),
      cards: [
        {
          eyebrow: pt("Consultoria humana"),
          icon: "Users",
          title: pt("Falar com um engenheiro Inova"),
          description: pt(
            "Conversa de 30 minutos com nosso time técnico para entender seu contexto e mostrar onde podemos ajudar.",
          ),
          features: [
            pt("Avaliação inicial gratuita"),
            pt("Sem compromisso de contratação"),
            pt("Engenheiro sênior certificado"),
          ],
          ctaLabel: pt("Agendar conversa"),
          ctaHref: "/calculadora",
          imageUrl: "/tablet.png",
        },
        {
          eyebrow: pt("Plataforma Inov.IA"),
          icon: "Bot",
          title: pt("Experimentar a plataforma"),
          description: pt(
            "Acesso a uma versão demo do Inov.IA com dados de exemplo, para você ver como os alertas e dashboards funcionam.",
          ),
          features: [
            pt("Demo guiada de 20 minutos"),
            pt("Setup do seu primeiro ativo"),
            pt("Trial de 30 dias incluso"),
          ],
          ctaLabel: pt("Pedir acesso demo"),
          ctaHref: "/calculadora",
          imageUrl: "/computer.png",
        },
      ],
    },
  },
  {
    key: "testimonials",
    value: {
      eyebrow: pt("Linha do tempo"),
      title: pt("20 anos construindo um padrão técnico próprio."),
      milestones: [
        {
          year: "2004",
          title: pt("Fundação"),
          description: pt(
            "Inova nasce do trabalho de campo em plantas brasileiras, fundada por engenheiros com vivência operacional de décadas.",
          ),
          imageUrl: "/about01.png",
        },
        {
          year: "2014",
          title: pt("Primeiro laboratório próprio"),
          description: pt(
            "Estrutura laboratorial certificada para ensaios físico-químicos e ferrografia analítica.",
          ),
          imageUrl: "/about02.png",
        },
        {
          year: "2024",
          title: pt("Lançamento Inov.IA"),
          description: pt(
            "Plataforma proprietária com IA preditiva para lubrificação industrial, integrada a CMMS de mercado.",
          ),
          imageUrl: "/about03.png",
        },
      ],
    },
  },
  {
    key: "footer",
    value: {
      logoUrl: "/logoWhite.png",
      tagline: pt(
        "Engenharia de lubrificação industrial com IA aplicada e laboratório próprio.",
      ),
      columns: [
        {
          title: pt("Soluções"),
          links: [
            { label: pt("Calculadora de perdas"), href: "/calculadora" },
            { label: pt("Cases"), href: "/cases" },
            { label: pt("Indústrias"), href: "/industrias" },
          ],
        },
        {
          title: pt("Conhecimento"),
          links: [
            { label: pt("Blog técnico"), href: "/blog" },
            { label: pt("Glossário"), href: "/glossario" },
            { label: pt("Materiais"), href: "/materiais" },
          ],
        },
        {
          title: pt("Empresa"),
          links: [
            { label: pt("Sobre"), href: "/#sobre" },
            { label: pt("Política de privacidade"), href: "/politica-de-privacidade" },
            { label: pt("Termos de uso"), href: "/termos-de-uso" },
          ],
        },
      ],
      contact: {
        email: "contato@inova.com.br",
        phone: "+55 00 0000-0000",
        address: pt("Cidade — UF"),
      },
      socials: [
        { icon: "facebook", href: "https://facebook.com/" },
        { icon: "youtube", href: "https://youtube.com/" },
      ],
      copyright: pt("© Inova Lubrificantes · Todos os direitos reservados."),
      devCredit: {
        text: pt("Desenvolvido por"),
        imageUrl: "/ex.png",
        href: "https://executivosdesign.com.br",
      },
    },
  },
  {
    key: "legal_privacy",
    value: {
      title: pt("Política de Privacidade"),
      body: pt(
        "Esta política descreve como tratamos seus dados pessoais coletados via formulários (incluindo a calculadora) e cookies analíticos. Em conformidade com a LGPD, você tem direito a solicitar exclusão dos seus dados a qualquer momento pelo email contato@inova.com.br.",
      ),
    },
  },
  {
    key: "legal_terms",
    value: {
      title: pt("Termos de Uso"),
      body: pt(
        "Ao utilizar este site e suas ferramentas (incluindo a calculadora de perdas), você concorda com estes termos. Os resultados apresentados são estimativas baseadas em benchmarks setoriais e não substituem laudo técnico individualizado.",
      ),
    },
  },
];
