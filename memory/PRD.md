# PRD — 5-Day WhatsApp Class Landing Page

## Original Problem Statement
Build a high-converting landing page for a free **5-Day WhatsApp Class** titled
"5 Coaching Secrets Every Aspiring Cricket Coach Must Know in the Modern Era",
run by a Level 3 Cricket Coach & Coach Educator in India.

Target audience: aspiring cricket coaches, retired players turning coach,
academy owners, parents of aspiring players. Color palette: Dark Blue + White +
Gold/Yellow. Modern, mobile-friendly, trust-building, no hype.

## User Choices (confirmed)
- Registration: form on page → save to DB + auto-redirect to WhatsApp with pre-filled message
- Coach details: placeholder for now
- WhatsApp number: `919363099707`
- Language: English only
- Admin dashboard for leads: yes

## Architecture
- **Frontend**: React 19 + CRACO + Tailwind + Shadcn/UI (sonner, select, input, label, button)
- **Backend**: FastAPI + Motor (async MongoDB)
- **DB**: MongoDB collection `leads`
- **Admin auth**: shared-secret Bearer token (`ADMIN_TOKEN` env var, default `cricket-coach-admin-2025`)
- Fonts: Outfit (headings) + Manrope (body)

## What's been implemented (Dec 2025)
- Landing page (`/`):
  - Hero with title, subtitle, CTA, trust strip, stat card, hero parallax
  - 5-Day Class Breakdown (vertical timeline with gold nodes)
  - Who It's For (bento grid with 4 audience cards)
  - What You'll Learn (6-skill grid with icons)
  - About the Coach (photo frame + credentials)
  - Registration Form (name, phone, email, role select, city) → POST `/api/leads` → opens `wa.me/919363099707` with pre-filled message
  - Footer with quick links + WhatsApp
  - Floating WhatsApp CTA with pulse animation
- Admin dashboard (`/admin`):
  - Token-based login
  - Stat cards (total leads, today's leads)
  - Sortable leads table with phone, email, role, city, timestamp
  - Logout
- Backend endpoints (all under `/api`):
  - `GET /` health
  - `POST /leads`
  - `POST /admin/login`
  - `GET /admin/leads` (Bearer)
  - `GET /admin/stats` (Bearer)

## Test Coverage
- 11/11 backend pytest cases passing
- Frontend playwright flows all passing (hero CTA scroll, form validation, form submit + WhatsApp redirect, admin login/logout, leads table, stats)

## Backlog / Next Tasks
- **P1**: Replace placeholder coach photo & bio with real assets when client provides them
- **P1**: Optional polish — loading skeleton on admin stat cards (current UX briefly shows 0 before fetch resolves)
- **P2**: Add CSV export of leads from admin dashboard
- **P2**: Add bilingual (English + Hindi) toggle for the landing page
- **P2**: Add testimonials section with academy/coach social proof
- **P3**: Add UTM tracking and lead source field for ads campaigns
- **P3**: Migrate `@app.on_event` to FastAPI lifespan handlers
- **P3**: Store `created_at` as native BSON datetime instead of ISO string
