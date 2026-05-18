# inova-api

Backend da plataforma Inova. **Fastify + Prisma + Postgres + JWT**.

Roda local com Docker. Quando crescer, sobe pra Railway/Render sem mudar nada no código.

## Stack

- **Fastify** (servidor HTTP, TypeScript)
- **Prisma** (ORM + migrations + Studio visual)
- **PostgreSQL 16** (banco)
- **bcryptjs** + **@fastify/jwt** (auth com senha hash + JWT)
- **Zod** (validação)
- **Docker Compose** (banco local)

## Como rodar pela primeira vez

```bash
# 1. instale as dependências (uma vez)
cd inova-api
npm install
# ou: pnpm install / yarn install

# 2. suba o banco (Postgres + Adminer) — precisa ter Docker Desktop instalado
docker compose up -d

# 3. aplique a migration inicial (cria todas as tabelas)
npx prisma migrate dev --name init

# 4. rode o seed (importa o conteúdo do site institucional + cria o admin)
npm run db:seed

# 5. inicie o servidor em modo dev
npm run dev
```

O servidor sobe em **http://localhost:3344**.

### Testar que está vivo

- `GET http://localhost:3344/` → JSON com info da API
- `GET http://localhost:3344/health` → `{ ok: true }`
- `GET http://localhost:3344/health/db` → confirma que o Postgres está acessível

### Login (via admin Next.js OU curl)

```bash
curl -X POST http://localhost:3344/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@inova.com","password":"inova123"}'
```

Retorna `{ token, user }`. Use o token em requests subsequentes:

```bash
curl http://localhost:3344/admin/me \
  -H "Authorization: Bearer <TOKEN>"
```

## Ver/editar dados sem SQL

Duas opções:

1. **Prisma Studio** (interface web bonita)
   ```bash
   npm run prisma:studio
   ```
   abre em `http://localhost:5555`

2. **Adminer** (já vem no docker-compose)
   abre em `http://localhost:8088`
   - System: PostgreSQL
   - Server: postgres
   - Username: inova
   - Password: inova
   - Database: inova

## Comandos úteis

| Comando | O que faz |
|---|---|
| `npm test` | roda toda a bateria de testes (40 testes hoje) |
| `npm run test:watch` | vitest em watch mode |
| `npm run test:setup` | aplica migrations no banco de teste |
| `npm run dev` | servidor com watch (recarrega ao salvar) |
| `npm run build` | compila pra `dist/` (produção) |
| `npm start` | roda a versão compilada |
| `npm run prisma:migrate` | cria nova migration após mudar `schema.prisma` |
| `npm run prisma:studio` | abre o Studio |
| `npm run db:seed` | re-executa o seed (idempotente) |
| `npm run db:reset` | apaga tudo e roda migrations + seed novamente ⚠️ |
| `docker compose up -d` | sobe Postgres + Adminer |
| `docker compose down` | desliga (mantém os dados no volume) |
| `docker compose down -v` | desliga e apaga volumes ⚠️ |

## Estrutura

```
inova-api/
├── prisma/
│   ├── schema.prisma           # modelo do banco
│   ├── seed.ts                 # importa conteúdo + cria admin
│   ├── seed-data/              # dados extraídos do institutional
│   └── migrations/             # geradas pelo Prisma
├── src/
│   ├── server.ts               # bootstrap Fastify
│   ├── env.ts                  # validação de env vars
│   ├── plugins/                # plugins Fastify
│   ├── modules/                # rotas agrupadas por domínio
│   │   ├── auth/
│   │   └── health/
│   └── lib/                    # prisma client, hash, jwt
├── docker-compose.yml          # postgres + adminer
└── .env                        # config local (gitignorado)
```

## Variáveis de ambiente

Veja `.env.example`. As principais:

- `DATABASE_URL` — string de conexão do Postgres
- `JWT_SECRET` — segredo do JWT (mín. 16 chars; troca antes de prod!)
- `COOKIE_SECRET` — segredo dos cookies (mín. 16 chars)
- `CORS_ORIGINS` — quem pode chamar essa API (default: localhost:3000, 3001)
- `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` — credenciais do admin inicial

## Roadmap

Este servidor está na **Fase 1** do `docs/PLANO-BACKEND.md` (no projeto `inova-institutional`).

Fases seguintes adicionam endpoints públicos (`/public/*`), CRUDs (`/admin/*`), upload (`/admin/uploads/*`), ingestão de eventos (`/track/*`) e captura de leads (`/leads`).
