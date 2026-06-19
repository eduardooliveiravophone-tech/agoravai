# Cristiane Streit Imóveis

Site institucional + catálogo de imóveis com área administrativa.

Stack: **Vite + React 18 + TypeScript + Tailwind v4 + React Router v6 + Supabase (client-only)**.

## Rodar localmente

```bash
npm install
cp .env.example .env   # preencha com as chaves do Supabase
npm run dev
```

## Build de produção

```bash
npm run build
npm run preview
```

## Deploy

### Vercel
1. Importe o repositório.
2. Framework preset: **Vite** (detectado automaticamente).
3. Adicione as variáveis de ambiente `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
4. Deploy. O `vercel.json` já cuida do rewrite SPA.

### Cloudflare Pages
1. Conecte o repositório.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Variáveis: `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`.
5. O arquivo `public/_redirects` cuida do roteamento SPA.

### Netlify
1. Build command: `npm run build`, publish dir: `dist`.
2. `public/_redirects` já está configurado.

## Backend (Supabase)

Tudo é client-only — não há servidor próprio. Tabelas usadas:

- `properties` — imóveis (RLS: leitura pública, escrita só admin)
- `user_roles` — roles (`admin`, `user`)
- Storage bucket público `property-images`

A migration original está em `supabase/migrations/`. Aplique-a no seu projeto Supabase ou recrie as tabelas conforme `src/integrations/supabase/types.ts`.

Para criar um admin: cadastre uma conta em `/login` e insira manualmente uma linha em `user_roles` com `role = 'admin'`.
