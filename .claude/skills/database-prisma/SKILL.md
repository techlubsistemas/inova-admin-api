---
name: database-prisma
description: Padrão de banco de dados (Prisma + Postgres) da plataforma Inova. Invocar com `/database-prisma` ao mudar schema, criar migration, debugar queries, ou escrever seed. Cobre comandos, padrão i18n, gotchas Prisma.
---

# Database (Prisma + Postgres) — Skill

Banco de dados da `inova-api`. **Postgres 16 + Prisma 5 + migrations versionadas + seed idempotente**.

## ⚠️ OBRIGATÓRIO
Leia `HISTORICO-E-PROXIMOS-PASSOS.md` antes de qualquer mudança de schema.

## Estado

| Item | Valor |
|---|---|
| Host dev | `localhost:5544` (container `inova-postgres`) |
| DB dev | `inova` |
| DB teste | `inova_test` (mesmo container, criado manualmente) |
| User/pass | `inova` / `inova` |
| Schema source | `prisma/schema.prisma` |
| Migrations | `prisma/migrations/` (gitadas) |
| Tabelas atuais | 13 (AdminUser, SiteSetting, PageMetadata, Case, Article, GlossaryTerm, Sector, Material, MaterialDownload, CalculatorConfig, CalculatorLead, PageView, TrackEvent, ConsentLog) |

## Comandos essenciais

```bash
# Schema → DB (dev)
npx prisma migrate dev --name <descricao>   # cria migration + aplica + regenera client
npm run prisma:generate                     # regenera só o client (após pull de migration alheia)
npm run prisma:studio                       # UI visual em :5555

# Seed
npm run db:seed                             # roda prisma/seed.ts (upsert idempotente)
npm run db:reset                            # ⚠️ apaga TUDO + migrate + seed

# Teste DB
npm run test:setup                          # aplica migrations no inova_test
docker exec inova-postgres psql -U inova -c "CREATE DATABASE inova_test;"   # 1ª vez
```

## Padrão i18n no schema

Toda string traduzível é `Json` com forma `{ pt: string, en: string | null }`.

```prisma
model Article {
  title       Json   // { pt: "...", en: null }
  excerpt     Json
  content     Json   // { pt: <TipTapJSON>, en: null }
}
```

No TypeScript:
```ts
type I18nText = { pt: string; en: string | null };
const helper = <T>(v: T) => ({ pt: v, en: null });
```

**Vantagem**: ativar EN no futuro = preencher campo `en`. Zero migration.

## Padrão de migration

1. Editar `prisma/schema.prisma`
2. Rodar `npx prisma migrate dev --name <descricao_curta>` → cria arquivo `prisma/migrations/YYYYMMDDHHMMSS_<nome>/migration.sql`
3. Confirma que arquivo é o esperado (lê o SQL)
4. Commit o `migration.sql` no git

⚠️ **NUNCA**:
- `prisma db push` (não versiona — só pra prototipagem rápida)
- Editar migration SQL após aplicada
- Deletar migration aplicada (use uma nova migration "revert" se precisar)

## Padrão de seed

`prisma/seed.ts` usa **upsert** em tudo — pode rodar várias vezes sem duplicar:

```ts
await prisma.glossaryTerm.upsert({
  where: { slug: t.slug },
  create: { ... },
  update: { ... },
});
```

Dados pesados (artigos) vêm de `prisma/seed-data/` ou importação dinâmica.

## Tratamento de erros Prisma comuns

| Código | Significado | HTTP esperado |
|---|---|---|
| `P2002` | Unique constraint violation (slug duplicado) | 409 Conflict |
| `P2025` | Record not found em update/delete | 404 Not Found |
| `P2003` | Foreign key constraint failed | 400 Bad Request |
| `P1000` | Auth failed (credenciais erradas) | erro de config |
| `P1001` | Can't reach DB | erro de infra |

Padrão de handling:
```ts
try {
  await prisma.x.update({ ... });
} catch (err) {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") return reply.code(404).send({ error: "Não encontrado" });
    if (err.code === "P2002") return reply.code(409).send({ error: "Já existe" });
  }
  throw err;
}
```

## JSON no Prisma — gotchas

1. **Update parcial não funciona em campos Json** — sempre passe o objeto completo. Para merge, leia, mescle em JS, escreva.
2. **Tipos do Prisma Client são `Prisma.JsonValue`** — pra ter tipos fortes no front, defina interfaces TS separadas e faça cast.
3. **`as object`/`as unknown as object`** em `.create()/.update()` é OK pra contornar `JsonNull` vs `Prisma.NullableJsonNullValueInput` quando passa objeto literal complexo.
4. **`null` em Json**: Prisma distingue `Prisma.JsonNull` (NULL no DB) de `Prisma.DbNull`. Pra passar null no campo Json, use `Prisma.JsonNull`. Pra `null` em campo Json opcional: `undefined`.

## Quando mudar o schema

1. Pense se é breaking change (drop column, rename) — precisa de migração de dados.
2. Para adicionar coluna nullable: trivial.
3. Para adicionar coluna NOT NULL: dê default ou faça em 2 migrations (add nullable → backfill → make required).
4. Para renomear: sempre 2 migrations (add new → migrate data → drop old).
5. Após mudar schema, **atualizar `seed.ts`** e **rodar testes**.

## Quando o usuário disser "esquece tudo"

```bash
npm run db:reset                            # dev
docker exec inova-postgres dropdb -U inova inova_test && \
docker exec inova-postgres createdb -U inova inova_test && \
npm run test:setup                          # teste
```

Destrutivo — confirma antes.
