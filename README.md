# Accrah Digital LLC — Vercel Portfolio

Conversion-focused static portfolio for **Accrah Digital LLC** featuring:
- **$99 Landing Page** (48-hour delivery)
- **AI-Integrated Website** (from $299 — includes 24/7 custom AI chatbot & lead capture)
- **Custom AI Systems & Automation** (budget-friendly workflow upgrades)
- **Live Interactive AI Assistant widget** (`Ask Accrah AI` proof-of-concept)
- **Interactive Scope Matcher** that pre-selects the right package in the inquiry form
- **3 clickable live demo landing pages** under `/demos/`
- **Inquiry form** (`#project-form`) with pre-filled email fallback to `accrahdigital@gmail.com`

## Deploy to Vercel

### Option 1: GitHub → Vercel (Auto-deploy on updates)
1. Push this folder to a GitHub repo.
2. In Vercel, click **Add New → Project** and import the repository.
3. No build command or output directory override is needed — headers and clean URLs are configured in `vercel.json`.

### Option 2: Vercel CLI
```bash
npm i -g vercel
vercel --prod
```

## Easy customizations
- **Founder name:** Edit line `"Accrah Digital LLC"` inside `.founder-meta` in `index.html` if you'd like to display your personal name above `"Founder & AI Consultant"`.
- **Pricing:** Update `$99` / `From $299` directly in `index.html` and `assets/js/main.js`.
- **Contact form backend:** The inquiry form currently opens a pre-filled email addressed to `accrahdigital@gmail.com`. To submit directly in-page, connect it to a Vercel Function (`/api/inquiry`) or a form service (e.g., Formspree/Web3Forms).
