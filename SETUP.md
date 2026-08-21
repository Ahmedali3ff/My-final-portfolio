# Ahmed Ali Portfolio — Setup Guide

## 1. Certificate Images

Place your certificate image files in `public/certificates/` with these exact names:

| File name | Certificate |
|---|---|
| `ibm-ml-python.jpg` | IBM Machine Learning with Python (Coursera) |
| `ibm-badge.jpg` | IBM Developer Skills Network Badge |
| `simplilearn-ai.jpg` | Simplilearn SkillUp — Intro to AI |
| `usaii-hackathon.jpg` | USAII Global AI Hackathon 2026 |
| `amd-hackathon.jpg` | AMD Developer Hackathon: ACT II |
| `purple-comet.jpg` | Purple Comet! Math Meet 2026 |
| `quantum-mechanics.jpg` | Global Quantum Mechanics Challenge 2026 |
| `coolest-projects.jpg` | Coolest Projects 2026 — Mobile Apps |
| `tks-acceptance.jpg` | TKS Letter of Acceptance |
| `global-youth-summit.jpg` | London Global Youth Summit 2026 |
| `anthropic-fluency-nonprofits.jpg` | AI Fluency for Nonprofits (Anthropic) |
| `anthropic-claude-api.jpg` | Claude with the Anthropic API |
| `anthropic-mcp.jpg` | Introduction to Model Context Protocol |
| `anthropic-claude-code.jpg` | Claude Code in Action |
| `anthropic-ai-fluency-framework.jpg` | Teaching the AI Fluency Framework |
| `netriders-cybersecurity.jpg` | OT CyberSecurity Foundations (Netriders) |

## 2. CV File

Place your CV at: `public/Ahmed_Ali_CV.pdf`

## 3. Environment Variables

Edit `.env.local`:

```env
RESEND_API_KEY=re_your_actual_resend_api_key
RESEND_TO_EMAIL=your_actual_email@gmail.com
```

To get a Resend API key:
1. Go to https://resend.com
2. Create a free account
3. Go to API Keys → Create API Key
4. Copy and paste it into `.env.local`

## 4. Update Contact Links

In `components/Hero.tsx`, `components/Contact.tsx`, and `components/Footer.tsx`, replace:
- `ahmedali@example.com` → your real email
- `https://wa.me/20xxxxxxxxxx` → your real WhatsApp link (format: `https://wa.me/20XXXXXXXXXX`)

## 5. Run Locally

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:3000

## 6. Deploy to Vercel

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo at https://vercel.com/new

**Set environment variables in Vercel dashboard:**
- `RESEND_API_KEY` = your Resend API key
- `RESEND_TO_EMAIL` = your email

## 7. Production Build Test

```bash
npm run build
npm run start
```
