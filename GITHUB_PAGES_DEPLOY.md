# Deploying the Landing Page to GitHub Pages

This project is configured to publish the React landing page as a **static site on GitHub Pages**, with the registration form still working.

The full FastAPI backend + admin dashboard only run on the **Emergent-hosted** version. On GitHub Pages, registrations are captured via WhatsApp (and optionally Formspree for email/dashboard tracking).

---

## What works on GitHub Pages

| Feature | Works on GH Pages? | Notes |
|---|---|---|
| Hero, curriculum, coach bio, all sections | Yes | Pure frontend |
| Floating WhatsApp button | Yes | Direct `wa.me` link |
| Registration form → WhatsApp redirect | Yes | Pre-fills user's name & role in the WhatsApp message |
| Registration form → Email/lead capture | Optional | Add a free Formspree endpoint (instructions below) |
| Admin dashboard (`/admin`) | No | Shows a clear "static mode" notice. Use Formspree dashboard or your WhatsApp inbox instead. |

---

## One-time setup (do this once)

### 1. Push the project to GitHub
- In the Emergent chat, click **Save to GitHub**.
- Create a new **public** repo (e.g. `sanjay-5day-class`).
- Push to the `main` branch.

> GitHub Pages requires a public repo on free plans.

### 2. Enable GitHub Pages
- Open your repo on GitHub → **Settings** → **Pages**.
- Under **Build and deployment**, set **Source** to **GitHub Actions**.
- That's it — the workflow at `.github/workflows/deploy.yml` will build and publish automatically on every push to `main`.

### 3. (Optional) Add Formspree for lead capture
If you also want every registration emailed to you / saved in a dashboard:

1. Sign up free at [https://formspree.io](https://formspree.io).
2. Create a new form. Copy the endpoint (looks like `https://formspree.io/f/xxxxxxx`).
3. In your GitHub repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:
   - Name: `REACT_APP_FORMSPREE_ENDPOINT`
   - Value: paste your Formspree URL
4. Re-run the workflow (any new push triggers it, or go to **Actions** → re-run the latest run).

If you skip this step, registrations still work — they just go straight to WhatsApp with the user's info pre-filled in the message. You'll see them in your WhatsApp chats.

---

## After setup

Every time you push a change to `main` (e.g. via Emergent → Save to GitHub), GitHub Actions will:
1. Build the React app
2. Publish it to GitHub Pages
3. Your live URL will be `https://<your-github-username>.github.io/<repo-name>/`

You can find the live URL under **Settings → Pages** after the first deploy.

---

## Routes

- `/` — Landing page (default)
- `/#/admin` — Admin route (shows static-mode notice on GH Pages)

> Note: Routes use **hash-based routing** (`#/`) for GitHub Pages compatibility. The `#` is normal and required.

---

## Custom domain (Hostinger or any registrar)

1. In **GitHub repo → Settings → Pages → Custom domain**, enter your domain (e.g. `coach-sanjay.com`).
2. In your domain registrar (Hostinger) DNS settings, add a **CNAME** record pointing to `<your-username>.github.io`.
3. Wait 5–30 min for DNS to propagate.
4. Tick **Enforce HTTPS** in GitHub Pages settings once it's available.

---

## Troubleshooting

- **Site shows a blank page**: check the build logs under the **Actions** tab on GitHub. Most often this is a path issue — the `homepage` field in `package.json` is set to `.` (relative paths), which works on any GitHub Pages URL.
- **Form submission silently fails**: make sure the Formspree secret is added correctly in repo settings, and that the Formspree form is "active" (you may need to confirm the form via the first test submission).
- **Admin page just shows the "Static Mode" message**: that's expected. Use Formspree for leads, or run the full Emergent deployment if you want the admin dashboard.

---

## Going back to the full backend (Emergent) version

The static-mode logic is gated behind `REACT_APP_STATIC_MODE`. The dev / Emergent build does **not** set this, so the FastAPI backend, admin dashboard, MongoDB lead storage, and login flow continue to work exactly as before. Nothing was removed.
