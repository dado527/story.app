# Story App — Starter

MVP starter per l'app di sviluppo storie (4 atti, blocchi da 5').
Include Next.js + Prisma + Postgres + API placeholder per ricerca web.

## Deploy rapido (Vercel)

1. Crea DB Postgres (Neon/Supabase) e copia la `DATABASE_URL`.
2. Ottieni API keys (opzionali per ora): `AI_API_KEY`, `BING_SEARCH_KEY` **o** `SERPAPI_KEY`, `TMDB_API_KEY`, `OMDB_API_KEY`.
3. Su Vercel: **New Project** → Importa repo → Aggiungi **Environment Variables** (vedi `.env.example`).
4. Deploy. Poi esegui migrazioni prisma (via Vercel CLI o temporaneamente con `prisma db push` in dev).

## Dev locale

```bash
npm i
cp .env.example .env
# imposta DATABASE_URL
npx prisma db push
npm run dev
```

Apri http://localhost:3000

## Note
- La ricerca web è **stub**: senza chiavi mostra pattern generici; con chiavi attive devi implementare le chiamate reali in `src/lib/research.ts`.
- Auth disattivata nello starter per semplicità.
