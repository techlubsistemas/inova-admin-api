-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'admin',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SiteSetting" (
    "key" TEXT NOT NULL,
    "value" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,

    CONSTRAINT "SiteSetting_pkey" PRIMARY KEY ("key")
);

-- CreateTable
CREATE TABLE "PageMetadata" (
    "route" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "ogImageUrl" TEXT,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "PageMetadata_pkey" PRIMARY KEY ("route")
);

-- CreateTable
CREATE TABLE "Case" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "clienteAnonimo" JSONB NOT NULL,
    "setorSlug" TEXT NOT NULL,
    "equipamentoSlug" TEXT NOT NULL,
    "problemaSlug" TEXT NOT NULL,
    "ano" TEXT NOT NULL,
    "duracao" JSONB NOT NULL,
    "resumo" JSONB NOT NULL,
    "heroImageUrl" TEXT,
    "heroImageAlt" JSONB,
    "desafio" JSONB NOT NULL,
    "diagnostico" JSONB NOT NULL,
    "solucao" JSONB NOT NULL,
    "kpis" JSONB NOT NULL,
    "depoimento" JSONB,
    "tagsExtras" JSONB,
    "seoTitle" JSONB,
    "seoDescription" JSONB,
    "ogImageUrl" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Case_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Article" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "excerpt" JSONB NOT NULL,
    "categoriaSlug" TEXT NOT NULL,
    "tags" JSONB NOT NULL,
    "autorNome" TEXT NOT NULL,
    "autorCargo" JSONB NOT NULL,
    "publicadoEm" TIMESTAMP(3) NOT NULL,
    "tempoLeituraMin" INTEGER NOT NULL,
    "heroImageUrl" TEXT,
    "heroImageAlt" JSONB,
    "destaque" BOOLEAN NOT NULL DEFAULT false,
    "content" JSONB NOT NULL,
    "ctaContextual" JSONB,
    "seoTitle" JSONB,
    "seoDescription" JSONB,
    "ogImageUrl" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Article_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "GlossaryTerm" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "termo" JSONB NOT NULL,
    "sigla" TEXT,
    "categoriaSlug" TEXT NOT NULL,
    "definicaoCurta" JSONB NOT NULL,
    "definicaoLonga" JSONB NOT NULL,
    "termosRelacionados" JSONB,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GlossaryTerm_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Sector" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "nome" JSONB NOT NULL,
    "tagline" JSONB NOT NULL,
    "descricao" JSONB NOT NULL,
    "heroImageUrl" TEXT,
    "equipamentosTipicos" JSONB NOT NULL,
    "problemasComuns" JSONB NOT NULL,
    "regulamentacao" JSONB NOT NULL,
    "faqs" JSONB,
    "seoTitle" JSONB,
    "seoDescription" JSONB,
    "ogImageUrl" TEXT,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Sector_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Material" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "title" JSONB NOT NULL,
    "description" JSONB NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "fileSizeBytes" INTEGER NOT NULL,
    "thumbnailUrl" TEXT,
    "categoria" TEXT NOT NULL,
    "requiresEmail" BOOLEAN NOT NULL DEFAULT false,
    "downloadCount" INTEGER NOT NULL DEFAULT 0,
    "published" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Material_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MaterialDownload" (
    "id" TEXT NOT NULL,
    "materialId" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "empresa" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MaterialDownload_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CalculatorConfig" (
    "id" TEXT NOT NULL DEFAULT 'default',
    "multipliers" JSONB NOT NULL,
    "defaults" JSONB NOT NULL,
    "genericDefaults" JSONB NOT NULL,
    "contaminationMultipliers" JSONB NOT NULL,
    "copy" JSONB NOT NULL,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CalculatorConfig_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CalculatorLead" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "telefone" TEXT NOT NULL,
    "empresa" TEXT,
    "cargo" TEXT,
    "inputs" JSONB NOT NULL,
    "outputs" JSONB NOT NULL,
    "locale" TEXT NOT NULL DEFAULT 'pt',
    "referrer" TEXT,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "utmContent" TEXT,
    "userAgent" TEXT,
    "ipHash" TEXT,
    "pais" TEXT,
    "cidade" TEXT,
    "status" TEXT NOT NULL DEFAULT 'novo',
    "notasAdmin" TEXT,
    "consentLgpd" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "CalculatorLead_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PageView" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sessionId" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "referrer" TEXT,
    "utmSource" TEXT,
    "utmMedium" TEXT,
    "utmCampaign" TEXT,
    "userAgent" TEXT,
    "deviceType" TEXT,
    "pais" TEXT,
    "cidade" TEXT,
    "locale" TEXT,

    CONSTRAINT "PageView_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TrackEvent" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sessionId" TEXT NOT NULL,
    "eventName" TEXT NOT NULL,
    "elementId" TEXT,
    "path" TEXT NOT NULL,
    "properties" JSONB,

    CONSTRAINT "TrackEvent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ConsentLog" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sessionId" TEXT NOT NULL,
    "consentAnalytics" BOOLEAN NOT NULL,
    "consentMarketing" BOOLEAN NOT NULL,
    "ipHash" TEXT,
    "userAgent" TEXT,

    CONSTRAINT "ConsentLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Case_slug_key" ON "Case"("slug");

-- CreateIndex
CREATE INDEX "Case_setorSlug_idx" ON "Case"("setorSlug");

-- CreateIndex
CREATE INDEX "Case_equipamentoSlug_idx" ON "Case"("equipamentoSlug");

-- CreateIndex
CREATE INDEX "Case_problemaSlug_idx" ON "Case"("problemaSlug");

-- CreateIndex
CREATE INDEX "Case_published_displayOrder_idx" ON "Case"("published", "displayOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Article_slug_key" ON "Article"("slug");

-- CreateIndex
CREATE INDEX "Article_categoriaSlug_idx" ON "Article"("categoriaSlug");

-- CreateIndex
CREATE INDEX "Article_destaque_publicadoEm_idx" ON "Article"("destaque", "publicadoEm");

-- CreateIndex
CREATE INDEX "Article_published_publicadoEm_idx" ON "Article"("published", "publicadoEm");

-- CreateIndex
CREATE UNIQUE INDEX "GlossaryTerm_slug_key" ON "GlossaryTerm"("slug");

-- CreateIndex
CREATE INDEX "GlossaryTerm_categoriaSlug_idx" ON "GlossaryTerm"("categoriaSlug");

-- CreateIndex
CREATE UNIQUE INDEX "Sector_slug_key" ON "Sector"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Material_slug_key" ON "Material"("slug");

-- CreateIndex
CREATE INDEX "MaterialDownload_materialId_idx" ON "MaterialDownload"("materialId");

-- CreateIndex
CREATE INDEX "CalculatorLead_createdAt_idx" ON "CalculatorLead"("createdAt");

-- CreateIndex
CREATE INDEX "CalculatorLead_status_idx" ON "CalculatorLead"("status");

-- CreateIndex
CREATE INDEX "PageView_createdAt_idx" ON "PageView"("createdAt");

-- CreateIndex
CREATE INDEX "PageView_sessionId_idx" ON "PageView"("sessionId");

-- CreateIndex
CREATE INDEX "PageView_path_idx" ON "PageView"("path");

-- CreateIndex
CREATE INDEX "TrackEvent_createdAt_idx" ON "TrackEvent"("createdAt");

-- CreateIndex
CREATE INDEX "TrackEvent_eventName_idx" ON "TrackEvent"("eventName");

-- CreateIndex
CREATE INDEX "TrackEvent_elementId_idx" ON "TrackEvent"("elementId");

-- AddForeignKey
ALTER TABLE "MaterialDownload" ADD CONSTRAINT "MaterialDownload_materialId_fkey" FOREIGN KEY ("materialId") REFERENCES "Material"("id") ON DELETE CASCADE ON UPDATE CASCADE;
