
# Prop AI — Next.js Site

A ready-to-deploy Next.js (App Router) site using Tailwind, framer-motion, lucide-react, and recharts.

## Local Dev
```bash
npm install
npm run dev
```

## Deploy to Vercel (fastest)
1. Create a new GitHub repo and push this folder.
2. Go to vercel.com → New Project → Import your repo.
3. Framework preset: **Next.js**. No extra settings needed.
4. Click **Deploy**.

## Deploy to Netlify
1. netlify.com → Add new site from Git → pick the repo.
2. Build command: `npm run build`
   Publish directory: `.next`
   (Netlify will auto-detect Next.js and set the correct adapter.)

## Notes
- The phone number is tap-to-call.
- Tailwind is preconfigured (see `tailwind.config.js` and `app/globals.css`).
- The margins chart uses Recharts.
