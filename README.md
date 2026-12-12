# DealFlow — Explainable B2B Matchmaking Platform

DealFlow is a high-utility, zero-fluff B2B matchmaking workbench built for live hackathon evaluation. It replaces noisy keyword directories with **hard-constraint enforcement**, **semantic synonym normalization**, **two-sided spare capacity discovery**, and an **inspectable audit trail**.

## Architecture

Monorepo layout:
- `/backend` — Express + Mongoose API on **port 5000**
  - Seamless **in-memory fallback** seeded with the exact same 100 companies if MongoDB is unreachable.
  - `/data/seedCompanies.js` — 8 exact starter companies (`c001`–`c008`) + 92 synthetic Indian B2B firms across Packaging, Food Processing, Logistics, Raw Materials, SaaS, and FMCG Distribution.
  - `/services/intakeParser.js` — Deterministic keyword/regex extractor (optional Gemini LLM enhancement if `GEMINI_API_KEY` is set).
  - `/services/matchingEngine.js` — Two-sided matching engine with hard-constraint exclusion (Certification, Region, MOQ), semantic synonyms, trust score, and transparent `scoreBreakdown`.
  - `/services/introGenerator.js` — Editable B2B intro message generator citing matched product, quantity, region, and certification.
  - `/services/metricsBenchmark.js` — Live 20-query verification suite.
- `/frontend` — Next.js (App Router) + TypeScript + Tailwind CSS + Lucide icons on **port 3000**
  - `/` — **Smart Intake Workspace** (two-column plain-text parser, inline editable constraint pills, confidence bar)
  - `/matches` — **Ranked Match Explorer** (KPI strip, Needs / Spare Capacity / Excluded tabs, collapsible filter rail, right slide-over inspection drawer, side-by-side Compare modal, Connect modal)
  - `/inbox` — **Deal Pipeline** (Incoming & Sent requests, Kanban/List toggle, live `Requested → In Discussion → Closed` stage transitions)
  - `/metrics` — **Judge Verification & Transparency** (live 20-query benchmark, honest data disclosure, DealFlow vs traditional directories table)

## Quick Start

### 1. Start Backend (Port 5000)
```bash
cd backend
npm install
npm start
```
Optional: Seed a running MongoDB instance explicitly:
```bash
npm run seed
```
If MongoDB is not running at `MONGODB_URI`, the server automatically boots with the identical 100-company in-memory dataset so the live demo never breaks.

### 2. Start Frontend (Port 3000)
In a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open **http://localhost:3000**.

## Environment Variables

`backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/dealflow
# Optional: enable Gemini LLM-enhanced intake parsing
# GEMINI_API_KEY=your_key_here
FRONTEND_ORIGIN=http://localhost:3000
```

`frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Deploying on Vercel (Monorepo)

Deploy `/backend` and `/frontend` as **two separate Vercel projects** from the same GitHub repository:

1. **Backend Vercel Project**
   - **Root Directory:** `backend`
   - **Framework Preset:** Other
   - Optional Env Vars: `MONGODB_URI`, `SESSION_SECRET`, `GEMINI_API_KEY`
2. **Frontend Vercel Project**
   - **Root Directory:** `frontend`
   - **Framework Preset:** Next.js
   - **Environment Variable:** `NEXT_PUBLIC_API_URL=https://<your-backend-project>.vercel.app`
   - *(Note: Setting Root Directory to `frontend` is required so Vercel finds `frontend/package.json` instead of returning `404: DEPLOYMENT_NOT_FOUND`.)*

## Key Demo Flows to Test

1. **Default company:** Starts viewing as **Sharma Foods (Bhopal, MP)**.
2. **Smart Intake (`/`):** Click **Load Sharma Foods Demo** → **Extract & Find Matches** → edit any inline pill → **Save Profile & View Ranked Matches →**.
3. **Ranked Matches (`/matches`):**
   - **For Your Needs:** `Narmada Flexipack` ranks **#1**.
   - **For Your Spare Capacity:** `Malwa Crunch` appears as a reverse buyer for namkeen contract manufacturing.
   - **Excluded by Constraints:** `Coastal Pack Solutions` is excluded with all 3 explicit red failure reasons (`Missing FSSAI`, `Doesn't serve MP`, `MOQ 50k > 20k`).
   - Click any card to open the **Right Slide-Over Inspection Drawer**, compare up to 3 matches side-by-side, or click **Connect** to send a real intro request.
4. **Deal Pipeline (`/inbox`):** Switch the top-bar dropdown to **Narmada Flexipack** (or **Malwa Crunch**) to see Sharma Foods' incoming request with its exact match reason summary, and move deals across `Requested → In Discussion → Closed`.
5. **Judge Metrics (`/metrics`):** Re-run the live 20-query benchmark and inspect **100% constraint accuracy** and measured latency.
