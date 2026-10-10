# 🧬 BioBuddy AI Architecture & Setup Guide

This guide details the security model, configuration, and production deployment of the **BioBuddy AI Scientific Assistant**.

---

## 🔒 Security Architecture Overview

### Why Client-Side API Keys Were Eliminated
In previous pre-launch iterations, BioBuddy requested visitor API keys and stored them in browser `localStorage`. For a public educational application, this is unacceptable because:
- Students and visitors should never be burdened with generating or supplying personal API keys.
- Client-side storage exposes keys to browser inspection, script injections (XSS), and malicious browser extensions.
- Direct browser calls to Google APIs leak secret API keys in URL query strings or network inspection tabs.

### The Secure Server-Side Architecture
1. **Zero Client Secret Storage:** Visitors never enter or view the application's Gemini API key.
2. **Server Environment Variable:** The secret key is loaded strictly on the server via `process.env.GEMINI_API_KEY`.
3. **Protected REST Header:** Server-to-Gemini requests use `x-goog-api-key` headers rather than URL query parameters, preventing leakages in access logs.
4. **Input Sanitization & Character Limits:** Prompts are capped at 3,000 characters; conversation history is truncated to the last 10 messages to limit token usage.
5. **Abuse Protection & Rate Limiting:** Built-in sliding-window rate limiting caps requests to 15 questions per minute per IP address.
6. **Graceful & Honest Fallback:** If `GEMINI_API_KEY` is not configured on the server, live generation is cleanly disabled and BioBuddy transparently displays an educational offline setup message while keeping the extensive curated scientific library active.

---

## 🚀 Quick Start (Local Development)

### 1. Prerequisites
- **Node.js** (v18.0.0 or higher, verified on Node v24+)
- A **Google Gemini API Key** from [Google AI Studio](https://aistudio.google.com/)

### 2. Configure Environment Variables
Create a `.env` file in the BioBuddy root folder (copied from `.env.example`):

```bash
# Windows PowerShell
Copy-Item .env.example .env
```

Open `.env` and insert your Gemini API key:
```ini
PORT=3000
GEMINI_API_KEY=AIzaSyYourActualKeyHere
GEMINI_MODEL=gemini-1.5-flash
RATE_LIMIT_PER_MINUTE=15
MAX_PROMPT_LENGTH=3000
```

> **Note:** `.env` is listed in `.gitignore` and must never be committed to public version control.

### 3. Start the Server
```bash
npm start
```
or directly:
```bash
node server.js
```

Open your browser at:
```
http://localhost:3000
```

---

## 🩺 Endpoints & Health Monitoring

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `/api/health` | `GET` | Lightweight health check reporting server readiness and key configuration state |
| `/api/ai/status` | `GET` | Detailed backend status, active model, and rate limit specifications |
| `/api/ai/chat` | `POST` | Secure generative chat proxy with input validation, cost limits, and history context |
| `/api/ai/test` | `POST` | Diagnostic probe testing live upstream connection to Google Gemini API |

---

## 🌐 Production Deployment Guides

### Option A: Render (Web Service)
1. Push your BioBuddy repository to GitHub or GitLab.
2. Log in to [Render](https://render.com/) and click **New + > Web Service**.
3. Connect your repository.
4. Set the following build and run settings:
   - **Environment:** `Node`
   - **Build Command:** *(leave empty or `npm install`)*
   - **Start Command:** `node server.js`
5. In **Environment Variables**, add:
   - `GEMINI_API_KEY` = `your_actual_gemini_api_key`
   - `GEMINI_MODEL` = `gemini-1.5-flash`
   - `NODE_ENV` = `production`
6. Click **Deploy Web Service**.

---

### Option B: Railway
1. Go to [Railway](https://railway.app/) and create a **New Project**.
2. Select **Deploy from GitHub repo**.
3. In the project **Variables** tab, add:
   - `GEMINI_API_KEY` = `your_actual_gemini_api_key`
   - `PORT` = `3000`
4. Railway will automatically detect `package.json` and start via `npm start`.

---

### Option C: Vercel (Serverless)
BioBuddy includes pre-configured serverless handlers in `/api/health.js`, `/api/ai/chat.js`, and `/api/ai/status.js`.
1. Install Vercel CLI or import the project on [vercel.com](https://vercel.com).
2. Under **Project Settings > Environment Variables**, add:
   - `GEMINI_API_KEY` = `your_actual_gemini_api_key`
   - `GEMINI_MODEL` = `gemini-1.5-flash`
3. Deploy:
   ```bash
   vercel --prod
   ```

---

### Option D: Docker Container
Create a `Dockerfile` in the root directory:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
COPY . .
ENV PORT=3000
ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t biobuddy .
docker run -p 3000:3000 -e GEMINI_API_KEY="your_api_key_here" biobuddy
```

---

### Option E: Linux VPS / Ubuntu (PM2 & Nginx)
1. Clone the repository to `/var/www/biobuddy`.
2. Create `/var/www/biobuddy/.env` with your `GEMINI_API_KEY`.
3. Install PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name biobuddy
   pm2 save
   pm2 startup
   ```
4. Configure Nginx reverse proxy to `http://localhost:3000`.

---

## 🛡️ Usage Controls & Cost Protection

| Control | Server Configuration | Purpose |
| :--- | :--- | :--- |
| **IP Rate Limiting** | `RATE_LIMIT_PER_MINUTE=15` | Prevents automated scraping and denial-of-service spam |
| **Max Prompt Length** | `MAX_PROMPT_LENGTH=3000` | Limits input character size to prevent excessive input tokens |
| **Max Output Tokens** | `maxOutputTokens: 2048` | Caps model completion length to avoid unbounded response charges |
| **History Pruning** | `history.slice(-10)` | Restricts chat context memory to recent turns |
| **Model Selection** | `gemini-1.5-flash` (Default) | Utilizes Google's fast, high-efficiency, cost-optimized tier |

> **⚠️ Multi-Instance Production Deployment Note:**
> The built-in rate limiter uses an in-memory sliding window, which is ideal for single-instance or container deployments. If deploying to a multi-instance horizontally scaled cluster (e.g. Kubernetes, multiple AWS ECS tasks, or serverless autoscaling), use a shared Redis/Upstash store or API gateway (e.g., Cloudflare Rate Limiting, Nginx `limit_req`, or Redis token bucket) so rate limits are synchronized across all nodes.
