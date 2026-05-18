// Carrega .env.test ANTES de qualquer import que dependa de env vars.
// Vitest executa este arquivo via `setupFiles` antes dos testes.

import dotenv from "dotenv";
import path from "node:path";

dotenv.config({
  path: path.resolve(process.cwd(), ".env.test"),
  override: true,
});

// Sanidade: garante que estamos no DB de teste, não no de dev
if (!process.env.DATABASE_URL?.includes("inova_test")) {
  throw new Error(
    `⛔ DATABASE_URL não aponta para inova_test. Atual: ${process.env.DATABASE_URL}`,
  );
}
