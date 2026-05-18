---
name: backend-testing
description: Padrão de testes do backend Inova (Vitest + Fastify inject + Prisma + banco de teste isolado). Invocar com `/backend-testing` ou ao escrever/rodar testes do `inova-api`. Cobre estrutura, helpers, padrões TDD e gotchas.
---

# Backend testing — Skill

Padrão de testes da `inova-api`. **Vitest + Fastify inject + DB de teste isolado**. Sem mocks de DB — usamos Postgres de verdade pra pegar bugs de migration, queries e tipos.

## ⚠️ OBRIGATÓRIO
- Leia `HISTORICO-E-PROXIMOS-PASSOS.md` antes de mexer (decisões e pendências).
- **Sempre escreva o teste primeiro**, depois o endpoint. TDD light.

## Stack confirmada

- **Vitest 2** (modern, fast, TS-native)
- **`fastify.inject()`** em vez de supertest — mais rápido, mesma API HTTP
- **`@prisma/client`** apontando para `inova_test` (DB separado no mesmo container Postgres)
- **`dotenv-cli`** + `.env.test` pra isolar credenciais

## Variáveis críticas

| Item | Valor |
|---|---|
| DB de teste | `inova_test` no mesmo container (`localhost:5544`) |
| Arquivo de env | `.env.test` (gitignorado) |
| Porta da API em teste | `3345` (não usada — `inject` não faz listen) |
| NODE_ENV | `test` (desativa logs do Fastify) |

## Comandos

```bash
npm test                                # roda toda a suíte (run, não watch)
npm run test:watch                      # vitest em watch
npm run test:setup                      # aplica migrations no inova_test
npm test -- glossary                    # roda só arquivos com "glossary" no nome
npm test -- -t "POST /admin/glossary"   # roda só testes com esse describe/it
```

Primeira vez (criar DB de teste):
```bash
docker exec inova-postgres psql -U inova -c "CREATE DATABASE inova_test;"
npm run test:setup
```

## Estrutura

```
tests/
├── setup.ts                # carrega .env.test ANTES de qualquer import (vitest setupFiles)
├── helpers/
│   ├── app.ts              # buildApp() — Fastify pronto pra inject()
│   ├── db.ts               # resetDb() + seedAdminForTest()
│   ├── auth.ts             # loginAsAdmin() → token; authHeader(token)
│   └── seed.ts             # seedMinimalContent() — fixtures mínimos
├── health.test.ts
├── auth.test.ts
├── content.test.ts
└── glossary.crud.test.ts
```

## Template de teste novo (copia e adapta)

```ts
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./helpers/app.js";
import { prisma, resetDb, seedAdminForTest } from "./helpers/db.js";
import { authHeader, loginAsAdmin } from "./helpers/auth.js";

describe("<ModuleName> CRUD", () => {
  let app: FastifyInstance;
  let token: string;

  beforeAll(async () => { app = await buildApp(); });
  afterAll(async () => { await app.close(); await prisma.$disconnect(); });
  beforeEach(async () => {
    await resetDb();
    await seedAdminForTest();
    token = await loginAsAdmin(app);
  });

  it("sem auth → 401", async () => {
    const res = await app.inject({ method: "POST", url: "/admin/xxx", payload: {} });
    expect(res.statusCode).toBe(401);
  });

  it("happy path", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/admin/xxx",
      headers: authHeader(token),
      payload: { /* payload válido */ },
    });
    expect(res.statusCode).toBe(201);
    expect(res.json().item.id).toBeTypeOf("string");
  });

  it("validação Zod errada → 400", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/admin/xxx",
      headers: authHeader(token),
      payload: { /* payload incompleto */ },
    });
    expect(res.statusCode).toBe(400);
    expect(res.json().error).toBe("ValidationError");
  });
});
```

## Cobertura mínima recomendada por endpoint CRUD

Para CADA recurso, escreva pelo menos:
- ✅ Happy path (201/200)
- ❌ Sem auth → 401
- ❌ Validação Zod faltando campo → 400
- ❌ Slug/unique duplicado → 409 (`Prisma P2002`)
- ❌ Recurso inexistente em PUT/DELETE → 404 (`Prisma P2025`)
- 🔄 Fluxo completo: create → list → update → delete → list vazio

## Gotchas

1. **`pool: forks` + `singleFork: true`** no `vitest.config.ts` — evita race condition de testes paralelos batendo no mesmo DB. Mais lento mas confiável.
2. **`sequence.concurrent: false`** — força execução serial dentro do mesmo arquivo.
3. **`resetDb()` no `beforeEach`** — cada teste é isolado, pode confiar no estado.
4. **Sanity check no setup.ts**: se `DATABASE_URL` não contém `inova_test`, joga erro. Protege contra acidente em DB de dev.
5. **Fastify logger desligado em NODE_ENV=test** — saída de teste limpa.
6. **`inject()` é síncrono no I/O** — não precisa fazer `listen`, mais rápido que supertest.
7. **Erros Prisma**: P2002 = unique constraint, P2025 = record not found. Use `Prisma.PrismaClientKnownRequestError` pra checar.
8. **JSON i18n no payload**: sempre `{ pt: "...", en: null }`. Schema Zod tem `i18nString` helper reutilizável (ver `glossary.schemas.ts`).
9. **Não cobrir tudo sempre**: priorize **endpoints novos e regressões**. Test what you fear breaking.

## Quando algum teste falha

Antes de "consertar" o teste:
1. Rode `npm test -- <arquivo> -t "<nome do teste>"` pra isolar
2. Confira se o erro é **da implementação** ou **expectativa errada**
3. Se for da implementação → corrija o código, NÃO afrouxe o teste
4. Se for expectativa → confirme com o usuário antes de mudar

## Próxima sessão checklist

Quando rodar testes:
```bash
docker compose up -d        # garante Postgres up
npm test                    # roda tudo
```

Se `inova_test` não existir:
```bash
docker exec inova-postgres psql -U inova -c "CREATE DATABASE inova_test;"
npm run test:setup
```
