# Aurora Life OS

**Aurora Life OS** is an installable Progressive Web App (PWA) personal mission control for capturing ideas, tracking habits, running experiments, managing focus sessions, and visualizing insights—paired with a dedicated multi-page marketing website and a separate administrative Command Center, all powered by Supabase and hosted on Vercel.

---

## Live Applications

| Application | Live URL | Purpose |
| :--- | :--- | :--- |
| **Aurora Life OS (App)** | **[aurora-life-os-peach.vercel.app](https://aurora-life-os-peach.vercel.app)** | Main PWA workspace for end users |
| **Marketing Website** | **[aurora-life-os-web.vercel.app](https://aurora-life-os-web.vercel.app)** | Multi-page product site, pricing, & customer account/checkout |
| **Admin Command Center** | **[aurora-life-os-admin.vercel.app](https://aurora-life-os-admin.vercel.app)** | Protected `is_admin` operations, billing, user, & app control portal |

---

## 1. Aurora Life OS App (`/`)

- **Action-First Dashboard:** Today's Focus, Quick Capture, Today's Habits, Today's Wins, Mood & Energy tracker, Weekly & Monthly progress, and Streak & Milestone stats.
- **Core Workspaces:** Capture, Library, Focus (with timer & utility queue), Habits, Experiments, Timeline, Insights (Category × Status heatmap + 14-day analytics), and Settings.
- **Aurora AI Voice Mode:** Northern Lights reactive canvas with floating Mic, Mute, and End controls, plus customizable voice styles (`Calm`, `Neutral`, `Supportive`).
- **Focus Music Player:** Built-in Web Audio soundscapes with custom track loading.
- **Themes:** Light, pure Black & White Dark Mode, and Neo-Brutalism.
- **Cloud Sync & Auth:** Email/password registration, email verification, password reset, security question recovery, and debounced cloud workspace sync via Supabase, plus local JSON/CSV/HTML export and restore in Settings.
- **PWA & Offline Support:** Installable on desktop and mobile with offline caching via `sw.js`.

---

## 2. Multi-Page Marketing Website (`web/`)

- **Light-Theme Default:** Opens in a clean Light theme with a persistent Light ↔ Dark theme toggle, and zero Admin Panel links.
- **Dedicated Pages:**
  - `index.html` — Overview, interactive 3D feature deck, and live Supabase-powered highlights
  - `features.html` — Full module breakdown
  - `pricing.html` — Dynamic Supabase plans, feature lists, and checkout links
  - `get-the-app.html` — PWA installation guide for iOS, Android, and desktop
  - `privacy.html` — Data protection, Supabase RLS, and local-first architecture details
  - `faq.html` — Frequently asked questions
  - `contact.html` — Customer inquiry form routed to the Admin Support Inbox
  - `account.html` — Linked from the header profile icon; customer registration, sign-in, Google Pay / UPI QR checkout with UTR submission, and order status tracking
- **Dynamic Controls & Analytics:** Reads SEO metadata and site banners from `app_config` and logs page/CTA events to `site_events`.

---

## 3. Admin Command Center (`admin/`)

- **Access Control:** Protected by Supabase Auth + `profiles.is_admin` verification (the first registered user is automatically granted admin privileges). Defaults to Light theme with a Light ↔ Dark toggle.
- **Modules:**
  - **Overview & Sales IQ:** Real-time revenue, conversion metrics, and incoming sales analytics.
  - **Payments:** Google Pay / UPI QR & Payee Name configuration, UTR verification, and payment approval or rejection with reason.
  - **Plans & Discount Codes:** Dynamic plan tiers, per-plan feature toggles, and promotional discount codes.
  - **Support Inbox:** Manage incoming app requests and website messages with response status tracking.
  - **Unfinished Checkouts & User Segmentation:** Track active, free, paying, pending-payment, expiring, expired/locked, and blocked users.
  - **SEO, Traffic & Marketing Kit:** Manage site metadata, banners, and traffic metrics.
  - **App Control & Storage Limits:** Configure global per-user Supabase storage quotas (default `100 MB` for standard users; unlimited for admins) and feature controls.
  - **App Updates & Help:** Push in-app update announcements and release notes.
  - **Telegram Bot & System Health:** Telegram bot webhook integration for chat-based habit/update logging, plus Supabase and GitHub health monitoring.

---

## Repository Structure

```text
.
├── index.html                  # Main Aurora Life OS PWA application
├── manifest.webmanifest        # PWA manifest (icons, theme, standalone display)
├── sw.js                       # Service worker for offline asset caching
├── web/                        # Multi-page marketing website (aurora-life-os-web)
│   ├── index.html              # Home page
│   ├── features.html           # Features showcase
│   ├── pricing.html            # Live Supabase pricing & plans
│   ├── get-the-app.html        # PWA install guide
│   ├── privacy.html            # Privacy & security overview
│   ├── faq.html                # FAQ page
│   ├── contact.html            # Contact & inquiry form
│   ├── account.html            # Customer auth, Google Pay / UPI QR checkout & UTR status
│   └── assets/                 # Shared CSS & JS (site.css, site.js)
├── admin/                      # Separate Admin Command Center (aurora-life-os-admin)
│   └── index.html              # Admin dashboard, Sales IQ, Payments, Plans, Inbox, Control
├── data/
│   └── aurora-demo-30days.json # Optional 30-day sample dataset (Settings → Restore JSON)
└── README.md                   # Project documentation
```

> **Note:** `index.html`, `manifest.webmanifest`, and `sw.js` remain at the repository root so static hosting on Vercel and the service worker scope (`/`) work with zero configuration.

---

## Deployment & Configuration

1. **Hosting (Vercel):** Three static projects deployed from `main` (`framework: null`):
   - Root (`/`) → `aurora-life-os`
   - `web/` → `aurora-life-os-web`
   - `admin/` → `aurora-life-os-admin`
2. **Authentication (Supabase):** In **Supabase Dashboard → Authentication → URL Configuration**, include your live Vercel URLs (`https://aurora-life-os-peach.vercel.app`, `https://aurora-life-os-web.vercel.app`) in **Site URL** and **Redirect URLs** so email verification links redirect properly.
3. **First Admin Setup:** Register your primary administrator account on the app or `account.html` and confirm the email link; the first registered user automatically receives `is_admin = true` to access `aurora-life-os-admin.vercel.app`.
4. **Demo Data (Optional):** Open **Settings → Data & Backup → Restore JSON** in Aurora and select `data/aurora-demo-30days.json` to load a 30-day sample workspace.
