# Odd Jobs Board (Supabase + Auth)

A minimal, deploy-ready job board where **anyone can browse**, but **only logged-in users can post**.

## Features
- React + Vite frontend
- Tailwind styling (no global frameworks needed)
- Supabase Auth (email/password)
- Supabase table `jobs` with RLS
- Vercel-ready

## Environment Variables
Set these in Vercel (Project → Settings → Environment Variables):
```
VITE_SUPABASE_URL=<your supabase project url>
VITE_SUPABASE_ANON_KEY=<your supabase anon key>
```

## Local Dev (optional)
```
npm install
npm run dev
```

