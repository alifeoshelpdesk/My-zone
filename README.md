# Aurora Life OS

**Aurora Life OS** is an installable Progressive Web App (PWA) personal mission control for capturing ideas, tracking habits, running experiments, managing focus sessions, and visualizing insights—backed by Supabase authentication and cloud workspace sync.

Live App: **[aurora-life-os-peach.vercel.app](https://aurora-life-os-peach.vercel.app)**

---

## Features

- **Action-First Dashboard:** Today's Focus, Quick Capture, Today's Habits, Today's Wins, Mood & Energy tracker, Weekly & Monthly progress, and Streak & Milestone stats.
- **Core Workspaces:** Capture, Library, Focus (with timer & utility queue), Habits, Experiments, Timeline, Insights (Category × Status heatmap + 14-day analytics), and Settings.
- **Aurora AI Voice Mode:** Northern Lights reactive canvas with floating Mic, Mute, and End controls, plus customizable voice styles (`Calm`, `Neutral`, `Supportive`).
- **Focus Music Player:** Built-in Web Audio soundscapes with custom track loading.
- **Themes:** Light, pure Black & White Dark Mode, and Neo-Brutalism.
- **Cloud Sync & Auth:** Email/password registration, email verification, password reset, and debounced cloud workspace sync via Supabase, plus local JSON export/restore/reset in Settings.
- **PWA & Offline Support:** Installable on desktop and mobile with offline caching via `sw.js`.

---

## Repository Structure

```text
.
├── index.html                  # Single-file Aurora Life OS application (UI, styles, logic)
├── manifest.webmanifest        # PWA manifest (icons, theme, standalone display)
├── sw.js                       # Service worker for offline asset caching
├── data/
│   └── aurora-demo-30days.json # Optional 30-day sample dataset (import via Settings → Restore JSON)
└── README.md                   # Project documentation
```

> **Note:** `index.html`, `manifest.webmanifest`, and `sw.js` remain at the repository root so static hosting on Vercel and the service worker scope (`/`) work with zero configuration.

---

## Deployment & Configuration

1. **Hosting (Vercel):** Deployed directly from `main` as a static site (`framework: null`).
2. **Authentication (Supabase):** In **Supabase Dashboard → Authentication → URL Configuration**, include `https://aurora-life-os-peach.vercel.app` in **Site URL** and **Redirect URLs** so email verification links redirect back to the live app.
3. **Demo Data (Optional):** Open **Settings → Data Management → Restore JSON** in Aurora and select `data/aurora-demo-30days.json` to load a 30-day sample workspace.
