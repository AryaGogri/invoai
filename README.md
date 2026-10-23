# InvoAI — Autonomous Banking Document Intelligence & Compliance Platform

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646cff?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38bdf8?logo=tailwind-css)](https://tailwindcss.com/)
[![Express](https://img.shields.io/badge/Express-4.21-white?logo=express)](https://expressjs.com/)
[![Gemini AI](https://img.shields.io/badge/Google_Gemini-3.6_Flash-orange?logo=google)](https://ai.google.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-emerald.svg)](LICENSE)

**InvoAI** is an enterprise-grade banking document intelligence and compliance automation platform built for tier-1 financial institutions (e.g., ICICI, HDFC, SBI, Axis) and insurance underwriters. It automates invoice verification, regulatory compliance validation (RBI & IRDAI), fraud detection, and insurance claim approvals using Google Gemini multimodal AI alongside a deterministic rules fallback engine.

---

## 🌟 Key Features

### 📄 Multimodal Document Intelligence & OCR
- **High-Fidelity Extraction:** Automatically extracts vendor/claimant details, folio numbers, invoice references, line items, and monetary totals from scanned PDFs and images.
- **Multimodal AI with Offline Resilience:** Uses Gemini (`gemini-3.6-flash`) when configured, with seamless fallback to a local **Deterministic Banking Rules Engine** if offline or without an API key.

### ⚖️ Regulatory Compliance & Anti-Fraud Engine
- **RBI Master Directions:** Validates 15-digit GSTIN structures, vendor tax compliance, and automated duplicate hash verification.
- **Dual-Authorization Controls:** Automatically triggers dual-level compliance approval (Finance Officer + Compliance Officer) for high-value transactions (> ₹5,00,000).
- **IRDAI Guidelines:** Enforces mandatory itemized hospital discharge verification, doctor registration checks, and surveyor report mandates for claims > ₹30,000.
- **Real-Time Risk Scoring:** Calculates dynamic 0–100 risk indexes with automated recommendations (`approve`, `reject`, `escalate`, `request_info`).

### 👥 Role-Based Workspaces & Dashboards
- **Executive Dashboard:** Macro-level financial KPIs, processing velocity, and compliance health.
- **Finance Dashboard:** Vendor disbursements, payment workflows, and duplicate invoice alerts.
- **Insurance Claims Dashboard:** Motor, health, and corporate claim adjudication with geo-tag validation.
- **Compliance & Audit Dashboard:** Real-time regulatory audit trail and RBI inspection logs.
- **Customer Portal:** Self-service document submission, OCR status, and tracking.
- **Admin System Dashboard:** Real-time API latency metrics, ingress monitors, and cluster diagnostics.

### 🤖 Context-Aware AI Banking Assistant
- Floating interactive copilot powered by Gemini and embedded banking RAG knowledge.
- Provides immediate answers to policy clauses, GST regulations, and claim status queries.

---

## 🏗️ Architecture & Tech Stack

```mermaid
graph TD
    Client["React 19 SPA (Tailwind CSS v4 + Framer Motion + Recharts)"]
    ViteServer["Vite 6 Development Server / Static Asset Middleware"]
    ExpressServer["Express.js Backend Server (port 3000)"]
    GeminiAPI["Google GenAI SDK (gemini-3.6-flash)"]
    RulesEngine["High-Precision Banking Rules & Offline RAG Engine"]

    Client -->|API Requests| ExpressServer
    ExpressServer -->|Dev Middleware| ViteServer
    ExpressServer -->|Primary| GeminiAPI
    ExpressServer -->|Fallback| RulesEngine
```

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Lucide React, Framer Motion, Recharts
- **Backend:** Node.js, Express.js, TypeScript (`tsx` runtime), `@google/genai`
- **Build System:** Vite 6, esbuild

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0 or higher recommended)
- `npm` (v9 or higher)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/your-username/invoai.git
cd invoai
npm install
```

### 2. Configure Environment Variables (Optional)
Copy the example environment file:
```bash
cp .env.example .env.local
```
Add your Google Gemini API key:
```env
GEMINI_API_KEY="your_api_key_here"
PORT=3000
```
> **Note:** Providing `GEMINI_API_KEY` is optional. The platform is designed with complete offline fallback capabilities and will function fully with its built-in banking rules engine if omitted.

### 3. Run Locally (Development)
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 4. Build for Production
```bash
npm run build
npm start
```

---

## 📡 API Reference

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check, version, and Gemini API key availability |
| `POST` | `/api/analyze-document` | Multimodal document extraction, risk scoring, and RBI/IRDAI validation |
| `POST` | `/api/chat` | Context-aware banking and compliance copilot conversation |

#### Sample `/api/health` Response
```json
{
  "status": "online",
  "system": "InvoAI Banking Intelligence Engine",
  "version": "2.4.0",
  "hasApiKey": true,
  "timestamp": "2026-10-23T14:45:00.000Z"
}
```

---

## 📜 Available Scripts

- `npm run dev` — Starts the combined Express backend and Vite frontend development server.
- `npm run build` — Generates optimized production client bundles and compiles `server.ts`.
- `npm run start` — Runs the compiled production server (`dist/server.cjs`).
- `npm run lint` — Validates TypeScript types across the entire project (`tsc --noEmit`).
- `npm run preview` — Previews the production Vite bundle locally.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
