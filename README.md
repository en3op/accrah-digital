# Accrah Digital LLC — Netlify Portfolio

Conversion-focused static portfolio for **Accrah Digital LLC** featuring:
- **$99 Landing Page** (48-hour delivery)
- **AI-Integrated Website** (from $299 — includes 24/7 custom AI chatbot & lead capture)
- **Custom AI Systems & Automation** (budget-friendly workflow upgrades)
- **Live Interactive AI Assistant widget** (`Ask Accrah AI` proof-of-concept)
- **Interactive Scope Matcher** that pre-selects the right package in the inquiry form
- **3 clickable live demo landing pages** under `/demos/`
- **Netlify Forms** already wired on `#project-form` (`name="accrah-inquiry"`)

## Deploy to Netlify in 2 minutes

### Option 1: Netlify Drop (Fastest, no Git required)
1. Go to https://app.netlify.com/drop
2. Drag and drop the entire `accrah-digital-portfolio` folder.
3. Netlify publishes immediately with HTTPS and automatically detects the contact form.
4. Set a custom site name like `accrahdigital` → `https://accrahdigital.netlify.app`.

### Option 2: GitHub → Netlify (Auto-deploy on updates)
1. Push this folder to a GitHub repo.
2. In Netlify, click **Add new site → Import an existing project** and pick the repo.
3. Publish directory is `.` (already configured in `netlify.toml`).

## Easy customizations
- **Founder name:** Edit line `"Accrah Digital LLC"` inside `.founder-meta` in `index.html` if you'd like to display your personal name above `"Founder & AI Consultant"`.
- **Pricing:** Update `$99` / `From $299` directly in `index.html` and `assets/js/main.js`.
- **Email notifications:** After deploying on Netlify, go to **Forms → Form notifications** and add `accrahdigital@gmail.com` to receive instant alerts whenever a prospect submits the inquiry form.
