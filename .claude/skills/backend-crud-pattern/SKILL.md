---
name: backend-crud-pattern
description: Receita pra adicionar um CRUD admin novo na inova-api (Fastify + Prisma + Zod + JWT + testes Vitest). Invocar com `/backend-crud-pattern` ao começar um módulo CRUD novo (ex: cases, articles, sectors, materials). Mostra o módulo glossary como exemplo de referência.
---

# Backend CRUD pattern — Skill

Receita pra criar um CRUD admin novo no `inova-api`. **Módulo de referência: `glossary`** (em `src/modules/glossary/`).

## ⚠️ OBRIGATÓRIO
- Leia `HISTORICO-E-PROXIMOS-PASSOS.md` antes (decisões e pendências).
- **TDD light**: escreva o teste primeiro, depois o endpoint.

## Estrutura por módulo

```
src/modules/<nome>/
├── <nome>.schemas.ts       # Zod (create, update, list params)
├── <nome>.routes.ts        # handlers Fastify
└── <nome>.service.ts       # (opcional) lógica complexa
```

E registrar em `src/server.ts`:
```ts
import { <nome>AdminRoutes } from "./modules/<nome>/<nome>.routes.js";
// ...
await fastify.register(<nome>AdminRoutes);
```

## Passo a passo (copie de `glossary`)

### 1. Schema Zod (`<nome>.schemas.ts`)

```ts
import { z } from "zod";

const i18nString = z.object({
  pt: z.string().min(1, "PT é obrigatório"),
  en: z.string().nullable().optional(),
});

export const createXSchema = z.object({
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  // ... campos específicos
  published: z.boolean().optional().default(true),
});

export const updateXSchema = createXSchema.partial();

export type CreateXInput = z.infer<typeof createXSchema>;
export type UpdateXInput = z.infer<typeof updateXSchema>;
```

### 2. Routes (`<nome>.routes.ts`)

5 endpoints padrão:
- `GET /admin/<recursos>` (lista) → JÁ EXISTE em `content.routes.ts` para módulos atuais. Se for recurso novo, criar aqui.
- `GET /admin/<recursos>/:id` (detalhe)
- `POST /admin/<recursos>` (criar — 201)
- `PUT /admin/<recursos>/:id` (atualizar — 200)
- `DELETE /admin/<recursos>/:id` (deletar — 204)

Template em `src/modules/glossary/glossary.routes.ts`. Pontos críticos:

```ts
const guard = { preHandler: [fastify.authenticate] };

fastify.post("/admin/x", guard, async (request, reply) => {
  const parsed = createXSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.code(400).send({
      error: "ValidationError",
      details: parsed.error.flatten().fieldErrors,
    });
  }
  try {
    const item = await prisma.x.create({ data: { ... } });
    return reply.code(201).send({ item });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      return reply.code(409).send({ error: "Slug já existe" });
    }
    throw err;
  }
});
```

### 3. Testes (`tests/<nome>.crud.test.ts`)

Veja skill `/backend-testing`. Cobertura mínima:
- POST happy path
- POST sem auth → 401
- POST validação faltando campo → 400
- POST slug duplicado → 409
- GET :id existente → 200
- GET :id inexistente → 404
- PUT happy path (parcial)
- PUT id inexistente → 404
- PUT slug duplicando outro → 409
- DELETE happy path → 204
- DELETE id inexistente → 404
- Fluxo completo create → list → update → delete → list vazio

### 4. Registrar em `server.ts`

Adicionar import e `await fastify.register(...)` antes do `fastify.get("/")`.

### 5. Frontend admin (separado, ver skill `/inova-admin`)

- Página de lista (já existe pras coleções principais) — adicionar botão "Novo" + tornar items clicáveis
- Página `/dashboard/<recurso>/novo` — usa `<RecursoForm mode="create" />`
- Página `/dashboard/<recurso>/[id]` — busca item + `<RecursoForm mode="edit" id={id} defaultValues={...} />`
- Componente `<RecursoForm>` em `src/components/` com `react-hook-form` + `zodResolver`

## Status atual da plataforma (Fase 2 parcial)

| Recurso | Backend CRUD | Testes | Frontend edit |
|---|---|---|---|
| glossary | ✅ | ✅ (13 testes) | ✅ |
| cases | ⏳ próximo | ⏳ | ⏳ |
| articles | ⏳ | ⏳ | ⏳ (precisa TipTap) |
| sectors | ⏳ | ⏳ | ⏳ |
| materials | ⏳ Fase 4 | ⏳ | ⏳ (precisa upload) |
| settings | ⏳ Fase 3 (só PUT, sem create/delete) | ⏳ | ⏳ |
| seo | ⏳ Fase 3 (só PUT) | ⏳ | ⏳ |
| calculator/config | ⏳ Fase 4 (só PUT) | ⏳ | ⏳ |
| leads | ⏳ Fase 4 (criação pelo site, gestão pelo admin) | ⏳ | ⏳ |

## Convenções

- **Sempre validar com Zod no backend** — não confie no cliente.
- **Sempre retornar erro estruturado**: `{ error: "Mensagem PT", details?: {...} }`.
- **Sempre retornar item recém-criado/editado**: facilita o cliente atualizar cache.
- **Sempre `published: boolean`** em recursos públicos — admin pode despublicar sem deletar.
- **Sempre `displayOrder: int`** em recursos exibidos em listas no site.
- **Slugs em URL**: `[a-z0-9-]+`, validados no Zod.
- **`createdAt` / `updatedAt`** automáticos via Prisma.

## Quando o usuário pedir "adicione CRUD pra X"

Sequência:
1. Conferir se já tem GET de lista em `content.routes.ts` (provavelmente sim)
2. Criar `src/modules/<X>/X.schemas.ts`
3. Criar `src/modules/<X>/X.routes.ts`
4. Registrar em `src/server.ts`
5. Escrever `tests/X.crud.test.ts` (TDD)
6. Rodar `npm test` — todos verdes
7. Frontend: form component + página `novo` + página `[id]` + atualizar lista
8. Testar no navegador
9. Commit
10. Atualizar `HISTORICO-E-PROXIMOS-PASSOS.md`
