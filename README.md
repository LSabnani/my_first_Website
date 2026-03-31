# Supply Chain AI Consulting Website

A React + Vite marketing site for an AI consulting offer focused on supply chain teams.

## What is included

- Conversion-focused landing page for your consulting offer
- Intake form that collects:
  - the **highest-value problem**
  - the team's recurring **pet peeves**
  - current tools and desired timeline
- Vercel serverless endpoint that emails submissions using `Resend`

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

## Vercel setup

Add these environment variables in Vercel:

```bash
RESEND_API_KEY=re_xxxxxxxxx
LEAD_NOTIFICATION_EMAIL=you@yourdomain.com
RESEND_FROM_EMAIL="Supply Chain AI Intake <onboarding@resend.dev>"
```

Then deploy normally to Vercel.

## Lead collection flow

The site sends the intake form to `api/intake.js`, which emails the submission to your inbox so you can review high-value problems and pet peeves quickly.
