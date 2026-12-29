# Green Lotus Ventures — site template

A credibility-building marketing site: landing page, services & pricing,
case studies, and contact/intake form. Built with Next.js (App Router) + Tailwind CSS, deploys
free on Vercel.

**This is a working draft, not final.** Placeholder branding and placeholder
case studies are marked clearly below — replace both before going live.

## What's a placeholder right now

- **Branding/colors**: no Green Lotus pitch deck was available when this was
  built, so it reuses the teal/gold/green palette from an earlier project.
  Swap colors in `tailwind.config.js` and fonts in `app/layout.js` once real
  brand assets exist.
- **Case studies** (`app/case-studies/page.js`): both cards are templates
  with `[Result pending]` placeholders. Do not deploy with fabricated
  results — replace with real engagements as they complete.
- **Copy**: services, pricing, and positioning text pull from prior research
  on AI consulting for SMBs — reasonable defaults, but yours to edit.

## Local development

```bash
npm install
cp .env.example .env.local   # fill in your own keys (see below)
npm run dev
```

Open http://localhost:3000

## Environment variables

| Variable | Required for | Where to get it |
|---|---|---|
| `RESEND_API_KEY` | Contact form emails | resend.com (free tier: 3,000 emails/mo) |
| `CONTACT_TO_EMAIL` | Contact form emails | Your own inbox address |

Without `RESEND_API_KEY`/`CONTACT_TO_EMAIL` set, contact form submissions
are logged to the server console instead of emailed — the form still works,
it just won't notify you until those are configured.

### Payments

The custom Stripe checkout route was removed for security: it let anyone create checkout pages for arbitrary names and amounts. Don't re-add it until it uses fixed-price Stripe Prices (server-side price IDs only). In the meantime, **Stripe Payment Links** or **Stripe Invoicing** from the Stripe Dashboard need no code.

## Deploying to Vercel (free tier)

1. Push this folder to a **new GitHub repo** (keep it separate from any
   other project — this is a standalone site).
   ```bash
   cd green-lotus-ventures
   git init
   git add .
   git commit -m "Initial Green Lotus Ventures site"
   git remote add origin <your-new-repo-url>
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com), sign in with GitHub, click
   **Add New → Project**, and import the repo. Vercel auto-detects Next.js —
   no config needed.
3. Before the first deploy (or right after, then redeploy), add the
   environment variables from the table above under
   **Project Settings → Environment Variables**.
4. Deploy. Vercel gives you a free `*.vercel.app` URL immediately; a custom
   domain can be added later under **Project Settings → Domains**.

## Project structure

```
app/
  page.js                 # Landing page
  services/page.js        # Services & pricing
  case-studies/page.js    # Case studies (placeholders — see above)
  contact/page.js         # Contact/intake form
  api/contact/route.js               # Form submission handler
components/
  Nav.js, Footer.js
```
