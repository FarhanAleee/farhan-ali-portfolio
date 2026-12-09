# Farhan Ali — AI Engineer portfolio
Next.js 14 (App Router), TypeScript, Tailwind, Framer Motion, Lucide.

## Run locally
```bash
npm install
cp .env.example .env.local   # all values optional
npm run dev                  # http://localhost:3000
npm run build
```
## Configure (optional env vars)
- `NEXT_PUBLIC_FORMSPREE_ID` — enables the contact form (free at formspree.io). Without it the form opens the visitor's email app addressed to you.
- `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_GITHUB_URL` — profile links; hidden until set.
- `NEXT_PUBLIC_SITE_URL` — your final domain, for social previews.
Project GitHub/demo links: add them in `lib/data.ts` once you have real URLs.

## Deploy to Vercel
1. `git init && git add . && git commit -m "Portfolio" && git branch -M main`
2. Create an empty GitHub repo, then `git remote add origin <url> && git push -u origin main`
3. vercel.com → Add New → Project → import the repo (Next.js is auto-detected).
4. Add the env vars above under Environment Variables, then Deploy.
