# PBP Prompt Converter — Vercel Deployment Guide

Built by [Your Name] | Synergy Technologies  
#PBP #PerspectiveBasedPrompting

---

## What's in this package

```
pbp-app/
├── public/
│   └── index.html        ← The full frontend app
├── api/
│   └── convert.js        ← Serverless proxy (hides your API key)
├── vercel.json           ← Vercel routing config
├── .env.example          ← Environment variable template
└── README.md             ← This file
```

---

## Deploy in 5 steps

### Step 1 — Get your Anthropic API key
1. Go to https://console.anthropic.com/keys
2. Create a new key
3. Copy it — you'll need it in Step 4

### Step 2 — Upload to GitHub
1. Create a new GitHub repository (can be private)
2. Upload all files in this folder maintaining the folder structure
3. Commit and push

### Step 3 — Connect to Vercel
1. Go to https://vercel.com and sign in (free account)
2. Click "Add New Project"
3. Import your GitHub repository
4. Click Deploy — Vercel auto-detects the config

### Step 4 — Add your API key (critical)
1. In Vercel, go to your project → Settings → Environment Variables
2. Add a new variable:
   - Name:  ANTHROPIC_API_KEY
   - Value: sk-ant-your-key-here
   - Environment: Production, Preview, Development (check all three)
3. Click Save

### Step 5 — Redeploy
1. Go to Deployments tab in Vercel
2. Click the three dots on your latest deployment → Redeploy
3. Your app is live at your-project.vercel.app

---

## Before you go live

Replace [Your Name] in these two files:
- public/index.html — appears in header badge, byline, explainer, share text, footer
- api/convert.js — appears in the system prompt sent to the AI

Simple find-and-replace in any text editor.

---

## How the proxy works

Users visit your app → type a prompt → click Convert  
↓  
Browser sends the prompt to /api/convert (your Vercel function)  
↓  
Vercel function adds your secret API key and calls Anthropic  
↓  
Response comes back to the browser  

Your API key never touches the browser. Users never see it.

---

## Custom domain (optional)

In Vercel → Settings → Domains → add your own domain e.g. pbp.synergytechnologies.com

---

## Questions?
Built with Claude by Synergy Technologies.
#PBP #PerspectiveBasedPrompting #AgenticAI
