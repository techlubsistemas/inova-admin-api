---
name: inova-api
description: Backend Fastify + Prisma + Postgres da plataforma Inova Lubrificantes. Invocar com `/inova-api` ao trabalhar em rotas, schema, seed, auth, ou qualquer arquivo dentro de `inova-api/`. Cobre stack, comandos, estrutura, convenções e gotchas.
---

# Inova API — Skill

Backend portável da plataforma Inova. Roda local em Docker, sobe sem mudanças para Railway/Render.

## ⚠️ OBRIGATÓRIO antes de codar

Leia o documento vivo do projeto:
`📲 G14 · INOVA APP (LEGADO)/HISTORICO-E-PROXIMOS-PASSOS.md`

Lá estão decisões, histórico e pendências em aberto. **Ao final da sessão, atualize**
(adicione entrada cronológica + marque pendências resolvidas; nunca apague).

## Stack confirmada (não trocar sem conversar)

- **Fastify 4** (não Express, não Nest) — TypeScript ESM
- **Prisma 5** + Postgres 16 (não Drizzle, não TypeORM)
- **@fastify/jwt** + `bcryptjs` para auth
- **Zod** para validação de body/params
- **tsx** como runtime dev (TypeScript direto, sem build step)
- **dotenv** para `.env`
- **Docker Compose** local: Postgres na porta **5544** + Adminer em **8080**

## Estado da plataforma

Veja `inova-platform.md` na raiz da pasta `📲 G14 · INOVA APP (LEGADO)` para
o mapa dos 3 projetos. Esta API é consumida por `inova-institutional` (site
público, fetch ISR público) e por `inova-admin` (painel, fetch com JWT).

## Variáveis críticas

| Item | Valor dev |
|---|---|
| Porta API | `3344` |
| Postgres host | `localhost:5544` (mapeado de 5432 do container) |
| Postgres user/pass/db | `inova / inova / inova` |
| DATABASE_URL | `postgresql://inova:inova@localhost:5544/inova?schema=public` |
| Admin inicial | `admin@inova.com / inova123` |
| Token cookie name | `inova_admin_token` |
| JWT expires | `7d` |

## Comandos essenciais

```bash
docker compose up -d                  # sobe Postgres + Adminer
docker compose down                   # desliga (mantém dados)
docker compose down -v                # APAGA dados (CUIDADO)

npm run dev                           # tsx watch — recarrega ao salvar
npm run build && npm start            # build + run produção

npx prisma migrate dev --name <nome>  # cria migration nova
npm run prisma:generate               # regenera Prisma Client após mudar schema
npm run prisma:studio                 # UI visual em :5555
npm run db:seed                       # roda seed (idempotente, upsert)
npm run db:reset                      # ⚠️ apaga tudo + migra + seed
```

## Estrutura de pastas

```
inova-api/
├── prisma/
│   ├── schema.prisma                 # SOURCE OF TRUTH do banco
│   ├── seed.ts                       # popula DB com conteúdo do institucional
│   ├── seed-data/                    # dados extraídos (cases, glossário, sectors, etc.)
│   └── migrations/                   # geradas pelo Prisma — gitadas
├── src/
│   ├── server.ts                     # bootstrap Fastify (registra plugins+rotas)
│   ├── env.ts                        # validação Zod das env vars
│   ├── plugins/                      # plugins Fastify (auth decorator)
│   ├── modules/<dominio>/            # 1 pasta por domínio: routes + schemas
│   └── lib/                          # prisma, hash, jwt, storage, email
├── uploads/                          # storage local (gitignorado)
└── docker-compose.yml
```

## Convenção: como adicionar um módulo novo

1. Adicione/atualize o modelo no `prisma/schema.prisma`
2. `npx prisma migrate dev --name <nome>` cria a migration
3. Crie pasta `src/modules/<dominio>/`:
   - `<dominio>.schemas.ts` — Zod schemas (body/params)
   - `<dominio>.routes.ts` — handlers Fastify
   - opcionalmente `<dominio>.service.ts` se a lógica crescer
4. Em `src/server.ts`, registre: `await fastify.register(<dominio>Routes, { prefix: '...' })`

## Padrão de rotas

- **Públicas (leitura do site)**: prefix `/public/*` — sem auth
- **Captura (do site)**: `/leads`, `/track/*`, `/consent`, `/materials/:slug/lead` — sem auth, com validação rígida
- **Admin (CRUD)**: prefix `/admin/*` — `preHandler: [fastify.authenticate]`
- **Auth**: `/auth/login`, `/auth/logout`, `/auth/refresh`, `/auth/forgot-password`

Sempre validar body com Zod ANTES de tocar o DB:

```ts
const parsed = schema.safeParse(request.body);
if (!parsed.success) {
  return reply.code(400).send({ error: "ValidationError", details: parsed.error.flatten().fieldErrors });
}
```

## Padrão de campos i18n

Campos traduzíveis no schema são `Json` com a estrutura `{ pt: string, en: string | null }`.
Hoje só PT está preenchido. Use o helper `pt()` em `prisma/seed-data/taxonomy.ts`:

```ts
import { pt } from "./taxonomy.js";
const titulo = pt("Texto em português");  // → { pt: "Texto…", en: null }
```

EN é Fase 7+; quando ativar, é só preencher o campo `en`. Sem migration.

## Padrão de auth

- Login retorna `{ token, user }`. Cliente guarda o token em cookie no browser.
- Em rotas protegidas: `{ preHandler: [fastify.authenticate] }` injeta `request.user = { sub, email }`.
- `request.user.sub` é o `AdminUser.id`.
- Senha SEMPRE via `bcrypt.hash(password, 10)`. Comparar com `bcrypt.compare`.
- Para fluxo de reset (Fase 6): gerar token com `jwt.sign({ sub: userId, action: 'reset' }, { expiresIn: '1h' })`.

## Gotchas conhecidos

1. **ESM + tsx**: imports relativos PRECISAM terminar em `.js` mesmo nos `.ts` (ex: `import { pt } from "./taxonomy.js"`). É o jeito que ESM resolve. Confuso, mas funciona.
2. **Prisma + Json**: ao atualizar campo Json, passe o objeto inteiro, não tente fazer merge parcial (Prisma sobrescreve). Para merge: leia, mescle em JS, escreva.
3. **Migration vs db push**: usar `prisma migrate dev` em dev (gera arquivo SQL versionado). NUNCA usar `prisma db push` (não versiona).
4. **Seed é idempotente**: tudo usa `upsert`. Pode rodar quantas vezes quiser sem duplicar.
5. **Seed de artigos**: lê dinamicamente de `../inova-institutional/src/content/articles`. Se a pasta não existir (API isolada em outro repo), pula com warning. Para portar definitivamente, exportar artigos para JSON no `seed-data/`.
6. **CORS**: lista de origens em `CORS_ORIGINS` (csv). Default: `http://localhost:3000,http://localhost:3001`. Em prod, atualizar com URL real do Vercel.
7. **IP nunca armazenado cru**: usar SHA-256 com `IP_HASH_SALT` para LGPD. Helper em `src/lib/` quando implementar Fase 5.
8. **Fastify 4 vs 5**: estamos na 4. JWT plugin v8 é compatível com Fastify 4. Não atualizar pra Fastify 5 sem checar plugins.

## Schema atual (resumo)

13 tabelas:
- **Auth**: `AdminUser`
- **Conteúdo fixo**: `SiteSetting` (key-value JSON), `PageMetadata`
- **Coleções**: `Case`, `Article`, `GlossaryTerm`, `Sector`
- **Materiais**: `Material`, `MaterialDownload`
- **Calculadora**: `CalculatorConfig`, `CalculatorLead`
- **Analytics**: `PageView`, `TrackEvent`, `ConsentLog`

Detalhe completo em `prisma/schema.prisma`.

## Quando o usuário pedir "ligar o site público à API"

É Fase 2. Plano:
1. Criar endpoints `GET /public/cases`, `GET /public/cases/:slug`, etc.
2. No `inova-institutional`, substituir `import { cases } from '@/content/cases'` por `fetch(${API_URL}/public/cases, { next: { revalidate: 60 } })`.
3. Manter `src/content_backup_pre_cms/` até validar tudo.
4. Quando validar Fase 5, deletar `src/content/` original.

## Quando o usuário disser "esquece tudo e refaz o banco"

```bash
npm run db:reset
```

Apaga TUDO, refaz migrations, re-seeda. Confirme antes de rodar — destrutivo.
