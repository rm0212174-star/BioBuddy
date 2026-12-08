# BioBuddy — MSc Biotechnology Learning, Research & Exam Prep Platform

BioBuddy is a full-stack web and Progressive Web Application (PWA) built for postgraduate **MSc Biotechnology** and life-sciences students. It combines comprehensive 24-subject postgraduate study notes, competitive exam preparation (GATE XL & CSIR-UGC NET), interactive bioinformatics & wet-lab tools, a full-screen AI science tutor, and a daily multidisciplinary science arcade.

**Live Application:** [https://biobuddy-2wq3.onrender.com](https://biobuddy-2wq3.onrender.com)

---

## Key Features

- **MSc Study Material Library (24 Subjects, 100 Chapters):** Structured postgraduate notes covering Molecular Biology, Cell Biology, Biochemistry, Genetics, Microbiology, Immunology, Bioinformatics, Biostatistics, Genomics, Proteomics, Metabolomics, Structural Biology, Bioprocess Engineering, Nanobiotechnology, and more—complete with SVG schematics, LaTeX/KaTeX equations, worked numericals, and academic references.
- **Exam Preparation (GATE XL & CSIR-UGC NET Life Sciences):** Interactive syllabus trackers, mock tests, question-of-the-day, and detailed answer reviews.
- **Ask BioBuddy AI Tutor:** Full-screen ChatGPT-style conversational interface powered server-side by the Google Gemini API with conversation history, per-user daily allowance tracking, and mathematical/scientific rendering.
- **Puzzle Arcade & Daily Science Challenge:** 6 interactive scientific games plus a 500-question multidisciplinary **Daily Science Challenge** rotating deterministically every midnight **IST (`Asia/Kolkata`)** across Biotechnology & Life Sciences, Laboratory Knowledge, Other Sciences, Logical Reasoning, and General Scientific Knowledge.
- **Bioinformatics & Lab Workspace:** Sequence Lab, Graph Studio, BioExcel, Phylogeny Viewer, Multi-Omics Studio, Scientific Calculator, Lab Equipment Guide, Scientific Diagrams, and Lab Notebook.
- **Student Profiles, Gamification & Admin Portal:** Supabase Auth (Google OAuth & passwordless email), persistent Supabase Storage profile avatars, XP/badges/leaderboard, and role-protected Admin Portal.
- **Themes & Mobile PWA:** Light, Study (warm paper), and Dark/True Black (AMOLED) themes with responsive mobile/desktop layouts and offline-ready PWA support.

---

## Technology Stack

- **Frontend:** Vanilla HTML5, CSS3 (custom design system + theme tokens), Modular ES6+ JavaScript, KaTeX, Lucide Icons, Service Worker PWA (`sw.js`).
- **Backend:** Node.js (`>= 18`) native HTTP server (`server.js`) with rate limiting, JWT verification, server-side Gemini proxy, and REST APIs.
- **Database, Auth & Storage:** Supabase (`PostgreSQL` with Row-Level Security, Supabase Auth, Supabase Storage `avatars` bucket).
- **AI Integration:** `@google/genai` (Google Gemini API, strictly server-side).
- **Deployment:** Render Web Service (`render.yaml` / Node runtime).

---

## Local Development Setup

### 1. Prerequisites
- **Node.js** `18+` (tested on Node `24.x`)
- A **Supabase** project (for authentication, `profiles` database, and `avatars` storage)
- A **Google Gemini API key** from Google AI Studio

### 2. Clone & Install
```bash
git clone https://github.com/rm0212174-star/BioBuddy.git
cd BioBuddy
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your own credentials (**never commit `.env` to Git**):

```bash
cp .env.example .env
```

| Variable | Required | Description |
|---|---|---|
| `PORT` | No | Local server port (defaults to `3000`) |
| `GEMINI_API_KEY` | Yes (for AI) | Server-side Google Gemini API key |
| `GEMINI_MODEL` | No | Gemini model identifier (e.g., `gemini-3.6-flash`) |
| `RATE_LIMIT_PER_MINUTE` | No | Per-IP rate limit for AI requests (default `15`) |
| `MAX_PROMPT_LENGTH` | No | Max prompt character length (default `2000`) |
| `APP_ORIGIN` | No | Public origin URL for CORS |
| `SUPABASE_URL` | Yes | Your Supabase project URL |
| `SUPABASE_ANON_KEY` | Yes | Your Supabase publishable `anon` key |
| `SUPABASE_SERVICE_ROLE_KEY` | Recommended (server-only) | Server-side Supabase service role key for admin directory & storage management (never expose in frontend) |
| `ADMIN_EMAIL` | Optional | Authorized admin account email(s) |

### 4. Supabase Database & Storage Setup
Run the SQL migration scripts in your Supabase SQL Editor in order:
1. `supabase-schema.sql` — core tables (`profiles`, `learning_progress`, `quiz_scores`, `user_badges`, `user_activity_events`) and RLS policies
2. `supabase-profile-permissions.sql` — `public.profiles` grants, owner-scoped RLS policies, and `on_auth_user_created` trigger
3. `supabase-storage-policies.sql` — `avatars` bucket configuration and per-user folder RLS policies on `storage.objects`

### 5. Run Locally & Execute Tests
```bash
npm start
```
Then open `http://localhost:3000`.

Run verification suites:
```bash
node test/check-dollars.js
node test/verify-access-control.test.js
node test/verify-navigation-auth-persistence.test.js
node test/verify-profile-avatar-persistence.test.js
```

---

## Deployment (Render)

1. Connect the GitHub `main` branch to a **Render Web Service**.
2. Build Command: `npm install`
3. Start Command: `npm start`
4. Configure all environment variables (`GEMINI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `APP_ORIGIN`, `ADMIN_EMAIL`) in the **Render Dashboard → Environment**.

---

## Security Practices

- All AI API keys (`GEMINI_API_KEY`) and privileged Supabase keys (`SUPABASE_SERVICE_ROLE_KEY`) are kept strictly server-side via environment variables.
- Supabase Row-Level Security (RLS) restricts profile and storage mutations to each authenticated user's own UUID (`auth.uid() = id`).
- `.env` and runtime student data files (`data/*.json`) are excluded from version control via `.gitignore`.


## License

This project is licensed under the [MIT License](LICENSE).
