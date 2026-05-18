// Helpers para o banco de teste.
// resetDb() limpa todas as tabelas em ordem reversa de FK.

import { prisma } from "../../src/lib/prisma.js";
import bcrypt from "bcryptjs";

export async function resetDb() {
  // Ordem importa por causa de FKs
  await prisma.materialDownload.deleteMany();
  await prisma.material.deleteMany();
  await prisma.calculatorLead.deleteMany();
  await prisma.trackEvent.deleteMany();
  await prisma.pageView.deleteMany();
  await prisma.consentLog.deleteMany();
  await prisma.case.deleteMany();
  await prisma.article.deleteMany();
  await prisma.glossaryTerm.deleteMany();
  await prisma.sector.deleteMany();
  await prisma.calculatorConfig.deleteMany();
  await prisma.pageMetadata.deleteMany();
  await prisma.siteSetting.deleteMany();
  await prisma.adminUser.deleteMany();
}

export async function seedAdminForTest(
  email = "admin@inova.com",
  password = "inova123",
  name = "Admin Test",
) {
  const passwordHash = await bcrypt.hash(password, 10);
  return prisma.adminUser.create({
    data: { email, passwordHash, name, role: "admin" },
  });
}

export { prisma };
