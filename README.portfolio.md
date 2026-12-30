<h1 align="center">Ajay Soni — Personal Portfolio & Projects Website</h1>

<p align="center">
  <strong>Canonical personal portfolio gateway &amp; prioritized projects showcase deployed at <a href="https://www.ajaysonidev.site/">ajaysonidev.site</a></strong><br>
  Zero-build static HTML/CSS/JS site with obsidian dark UI (<code>#0b0c0e</code>), flagship crown highlights, structured SEO/JSON-LD, AI crawler guidance (<code>llms.txt</code>), accessible lightbox, and downloadable resume.
</p>

<p align="center">
  <img alt="Focus" src="https://img.shields.io/badge/focus-Applied%20AI%2FML%20%26%20CV-blue">
  <img alt="Certification" src="https://img.shields.io/badge/SAS-Certified%20Associate-success">
  <img alt="Stack" src="https://img.shields.io/badge/site-Static%20HTML%20%2F%20CSS%20%2F%20JS-yellow">
  <img alt="Theme" src="https://img.shields.io/badge/theme-Obsidian%20Dark%20%230b0c0e-181717">
  <img alt="SEO" src="https://img.shields.io/badge/SEO-JSON--LD%20%2B%20llms.txt-purple">
  <img alt="Deploy" src="https://img.shields.io/badge/deploy-Vercel-black">
</p>

<p align="center">
  <a href="https://www.ajaysonidev.site/">Website</a> ·
  <a href="https://www.ajaysonidev.site/projects">Projects</a> ·
  <a href="https://www.linkedin.com/in/ajaysonidev/">LinkedIn</a> ·
  <a href="https://github.com/AjaySoniDev">GitHub</a> ·
  <a href="https://www.instagram.com/ajaysonidev/">Instagram</a> ·
  <a href="mailto:officialprofessionalmail@gmail.com">Email</a>
</p>

<p align="center">
  <a href="#overview">Overview</a> ·
  <a href="#what-this-repo-contains">Contents</a> ·
  <a href="#implemented-pages">Pages</a> ·
  <a href="#featured-projects-priority-order">Projects</a> ·
  <a href="#features">Features</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#deployment">Deployment</a>
</p>

---

## Overview

This document describes the **personal portfolio website** and **Projects tab** (`/projects`) housed inside the `AjaySoniDev` repository and deployed on Vercel at [`https://www.ajaysonidev.site/`](https://www.ajaysonidev.site/). The root [`README.md`](README.md) is kept strictly as the GitHub profile README.

The site is designed as a fast, zero-dependency static gateway featuring:
- an obsidian dark interface (`#0b0c0e`) with responsive desktop and mobile layouts;
- a prioritized 10-project showcase on `projects.html`, highlighting the **two flagship projects** (`VeriTrustLab-Security` and `VXN-RAMNet`) with amber/gold **crown badges** and elevated card borders;
- full SEO and AI-crawler readiness (`Schema.org` `@graph` JSON-LD, `llms.txt`, `robots.txt`, `sitemap.xml`, `site.webmanifest`).

```text
Visitor / Recruiter / Search & AI Crawler
  ↓
Vercel Edge (www.ajaysonidev.site)
  ├── Security & Cache Headers (vercel.json)
  ├── Profile Gateway (index.html)
  ├── Prioritized Projects Showcase (projects.html — 2 Flagship Crown Cards + 8 Projects)
  ├── Downloadable Resume (Resume.pdf)
  └── Discovery Metadata (llms.txt, robots.txt, sitemap.xml, site.webmanifest)
```

---

## What This Repo Contains

| Area | What is included |
|---|---|
| Profile gateway | `index.html` — avatar/status indicator, headline, one-click email copy, 7 link cards (`Projects`, `GitHub`, `LinkedIn`, `Download Resume`, `DevArise Platform`, `Email`, `Instagram`), accessible featured-image lightbox, social footer, and Schema.org `@graph` JSON-LD (`Person`, `WebSite`, `ProfilePage`). |
| Projects showcase | `projects.html` — curated 10-project grid ordered from flagship to foundational, featuring inline SVG **crown flagship badges** on `VeriTrustLab` and `VXN-RAMNet`, scroll progress hairline, staggered reveal animations, and social footer. |
| Stylesheets | `styles.css`, `portfolio-enhancements.css` (includes `.project-card--flagship` and `.project-badge--flagship` crown/amber highlight styling), and `desktop-responsive.css`. |
| Progressive enhancement JS | `app.js` — obsidian dark-theme enforcement (`#0b0c0e`), clipboard copy with fallback and toast feedback, accessible lightbox dialog (Escape/backdrop close &amp; focus restore), scroll progress bar, `IntersectionObserver` reveals, pointer ambient glow, subtle 3D card tilt (fine pointer only), and `prefers-reduced-motion` support. |
| Resume &amp; brand assets | `Resume.pdf`, `profile-search-icon.png`, `favicon.png`, and `assets/` (profile portrait, featured lightbox image, official Gmail/Instagram/DevArise/PDF/Projects SVGs, and `ICON_SOURCES.md`). |
| SEO &amp; PWA metadata | `llms.txt`, `robots.txt` (explicitly allowing major search and AI crawlers), `sitemap.xml` (with image sitemap metadata), and `site.webmanifest` (installable web app metadata + GitHub/LinkedIn shortcuts). |
| Edge configuration | `vercel.json` — `cleanUrls: true`, immutable 1-year caching for `/assets/*`, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, and permanent `/favicon.ico` → `/profile-search-icon.png` redirect. |

---

## Implemented Pages

| Route | File | Purpose |
|---|---|---|
| `/` | `index.html` | Canonical profile landing page, contact/social links, DevArise link, Resume download, and featured image viewer. |
| `/projects` | `projects.html` | Prioritized showcase of 10 projects ordered from flagship systems to foundational work, with crown badges on the 2 flagship cards. |
| `/Resume.pdf` | `Resume.pdf` | Direct downloadable PDF resume (`Ajay-Soni-Resume.pdf`). |

---

## Featured Projects (Priority Order)

The Projects tab (`projects.html`) is sequenced from **flagship systems → research + proof → community impact → core fundamentals → practical tools → origin story**, matching the live summary of each repository:

| # | Project | Badge | Visibility | Live Repository Summary |
|---:|---|---|---|---|
| 1 | [`VeriTrustLab-Security`](https://github.com/AjaySoniDev/VeriTrustLab-Security) | 👑 **Flagship · Security** | Private | Evidence-aware email threat investigation platform with MailGraph parsing, Trust-Boundary GeoTrace, Campaign Memory, Ed25519 Evidence Passports, SMTP gateway, Vercel APIs, and Supabase persistence. |
| 2 | [`VXN-RAMNet`](https://github.com/AjaySoniDev/VXN-RAMNet) | 👑 **Flagship · Research** | Public | Offline camera-based visual route-memory research core using deterministic sampling, EfficientNetB0 descriptors, abstention logic, checksummed artifacts, 11-method evaluation, and 80% branch-coverage gate. |
| 3 | [`VisionX`](https://github.com/AjaySoniDev/VisionX) | `Evidence site` | Public | SIH 2026 judge-facing static evidence site for the VisionX assistive wearable concept featuring VXN-RAMNet research sources, claim traceability, reproducible benchmarks, Playwright checks, and `/demo`. |
| 4 | [`AI-DS-100`](https://github.com/AjaySoniDev/AI-DS-100) | `Project lab` | Public | Structured AI and Data Science project lab featuring 78 independent ZIP bundles across Basic (29), Intermediate (27), and Advanced (22) tracks covering ML, forecasting, NLP, CV, fraud, and SHAP. |
| 5 | [`AdversarialPrompt-Scanner`](https://github.com/AjaySoniDev/AdversarialPrompt-Scanner) | `AI security` | External / check link | Prompt-injection and adversarial-prompt scanning workflow for protecting downstream LLM interactions. |
| 6 | [`PerceptronX-Lib`](https://github.com/AjaySoniDev/PerceptronX-Lib) | `Learning library` | Public | Educational Python perceptron library exposing gradient descent, scaling checks, sigmoid and softmax activations, validation splitting, linear/binary/multiclass paths, prediction, and metric scoring. |
| 7 | [`AutoML-Tool`](https://github.com/AjaySoniDev/AutoML-Tool) | `ML tool` | Public | Guided Python Shiny prototype for tabular ML workflows with CSV upload, missing-value imputation, encoding, degree-2 polynomial features, baseline model comparison, selection, and prediction inputs. |
| 8 | [`AutoEDA-Tool`](https://github.com/AjaySoniDev/AutoEDA-Tool) | `EDA tool` | Public | Interactive single-file R Shiny app for exploratory data analysis with CSV upload, summary stats, histograms, scatter plots, IQR outlier detection, data types, density plots, and Pearson correlation. |
| 9 | [`Weather-Sense-ML`](https://github.com/AjaySoniDev/Weather-Sense-ML) | `Desktop ML` | Public | Cross-language C Win32 GUI and Python scikit-learn weather condition classifier using a Random Forest model, label encoder, `popen` subprocess inference, and in-memory history of up to 100 predictions. |
| 10 | [`Num-Guess-C`](https://github.com/AjaySoniDev/Num-Guess-C) | `First project` | Public | Native Unicode Win32 number-guessing game written in C featuring event-driven controls, input validation, 5-attempt limit, attempt-based scoring, contextual hints, and persistent session score state. |

### Other Active Repositories Under `@AjaySoniDev` (Not Listed on `/projects`)

| Repository | Visibility | Role |
|---|---|---|
| [`VeriTrustLab-Main`](https://github.com/AjaySoniDev/VeriTrustLab-Main) | Private | Standalone static parent landing gateway for `veritrustlab.in` with strict CSP, 15 temporary redirects, and Playwright regression checks. |
| [`PeerLine-Website`](https://github.com/AjaySoniDev/PeerLine-Website) | Private | Browser-first Supabase campus collaboration platform with feeds, profiles, Knowledge Hub, hackathons, lost &amp; found, verification, and Android App Links. |
| [`DevArise`](https://github.com/AjaySoniDev/DevArise) | Private | Multi-role Supabase event-operations platform with public discovery, first-party registration, org onboarding, organizer workspaces, and admin governance. |
| [`CodePilot`](https://github.com/AjaySoniDev/CodePilot) | Private | Browser-native Python notebook workspace with Pyodide `0.23.4`, local-first snapshots, Supabase RLS sync, and OpenRouter AI proxy. |
| [`KidzIQGlobal`](https://github.com/AjaySoniDev/KidzIQGlobal) | Private | Static EdTech landing site and Module 1 financial-literacy curriculum package (kept for transfer). |

---

## Features

| Area | Current Implementation |
|---|---|
| Flagship crown highlights | `.project-card--flagship` and `.project-badge--flagship` apply an amber/gold border, subtle glow, and inline SVG crown icon exclusively to `VeriTrustLab` and `VXN-RAMNet`. |
| Structured identity | Schema.org JSON-LD `@graph` defining `Person`, `WebSite`, and `ProfilePage` with `hasCredential` for *SAS Certified Associate: Modeling Using SAS Visual Statistics*. |
| AI-crawler readiness | `llms.txt` provides canonical identity and public-source guidance; `robots.txt` explicitly permits `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Google-Extended`. |
| Accessible interactions | Skip links, ARIA labels/roles, Escape-to-close lightbox with focus restoration, live-region toast notifications, and `<noscript>` reveal fallbacks. |
| Motion &amp; pointer polish | Subtle 3D tilt, card spotlight, scroll progress bar, and ambient pointer glow gated to fine pointers and disabled when `prefers-reduced-motion: reduce`. |
| Clipboard reliability | Uses `navigator.clipboard.writeText` in secure contexts with a hidden `<textarea>` + `execCommand('copy')` fallback. |
| Asset caching &amp; CSP | `vercel.json` serves `/assets/*` with `max-age=31536000, immutable`, `/profile-search-icon.png` with 24-hour revalidation, and a hardened Content-Security-Policy. |

---

## User Flow

```text
Open www.ajaysonidev.site
  ↓
View profile identity, availability indicator & headline
  ↓
Copy email OR open Featured Image Viewer
  ↓
Open /projects (Flagship crown cards #1–#2 → Evidence & Lab #3–#4 → Security & Core ML #5–#6 → Tools & Origin #7–#10)
  ↓
OR download Resume.pdf / visit GitHub · LinkedIn · DevArise · Instagram
```

---

## Architecture

```mermaid
flowchart TD
  VISITOR["Visitor / Search Engine / AI Crawler"] --> VERCEL["Vercel Edge (www.ajaysonidev.site)"]
  VERCEL --> HDR["CSP + Security + Cache Headers (vercel.json)"]
  VERCEL --> HOME["index.html (Profile Gateway + JSON-LD)"]
  VERCEL --> PROJ["projects.html (10 Prioritized Cards · 2 Flagship Crown Badges)"]
  VERCEL --> META["llms.txt · robots.txt · sitemap.xml · site.webmanifest"]
  VERCEL --> PDF["Resume.pdf"]

  HOME --> CSS["styles.css + portfolio-enhancements.css + desktop-responsive.css"]
  PROJ --> CSS
  HOME --> JS["app.js (Lightbox, Copy, Tilt, Scroll Progress, Reveals)"]
  PROJ --> JS
  HOME --> ASSETS["assets/ (profile.jpg, image.jpg, official SVGs)"]
```

---

## Trust Boundaries & Claim Boundaries

1. **Public-source grounding** — as documented in `llms.txt`, use `ajaysonidev.site`, GitHub, and LinkedIn as primary public evidence; do not infer unverified employers, metrics, or production maturity beyond committed sources.
2. **Removed &amp; private links** — `Waste-Segmentation-CNN` was removed from `projects.html` after deletion. `VeriTrustLab-Security` is currently a private repository; `AdversarialPrompt-Scanner` is currently retained on `projects.html` and should be verified if renamed, deleted, or private.
3. **Icon attribution** — third-party brand icon origins (Google Gmail, Meta Instagram, Adobe PDF guidelines, Google Material Design Icons) are tracked in [`assets/ICON_SOURCES.md`](assets/ICON_SOURCES.md).
4. **Static site scope** — this repository contains no backend server, database, analytics tracker, or runtime secrets.

---

## Structure

```text
AjaySoniDev/
├── assets/
│   ├── devarise-logo.svg         # DevArise brand mark
│   ├── devarise-wordmark.svg     # DevArise wordmark
│   ├── gmail-official.svg        # Official Gmail product SVG
│   ├── ICON_SOURCES.md           # Icon attribution & guidelines
│   ├── image.jpg                 # Lightbox featured image (lazy-loaded)
│   ├── instagram-official.svg    # Official Instagram gradient glyph
│   ├── pdf-icon.svg              # PDF glyph
│   ├── profile.jpg               # Canonical profile portrait (640x640)
│   ├── projects-icon-black.svg   # Material dashboard glyph (dark)
│   └── projects-icon.svg         # Material dashboard glyph
├── .gitignore
├── app.js                        # UI interactions & progressive enhancement
├── desktop-responsive.css        # Desktop layout overrides
├── favicon.png                   # Fallback favicon
├── index.html                    # Main profile & links gateway
├── llms.txt                      # AI-crawler identity & guidance
├── portfolio-enhancements.css    # Brand surfaces, lightbox & crown flagship badge styles
├── profile-search-icon.png       # Primary 96x96 search/favicon icon
├── projects.html                 # Prioritized 10-project showcase (2 flagship crown cards)
├── README.md                     # GitHub profile README (kept separate)
├── README.portfolio.md           # Portfolio website & projects documentation (this file)
├── Resume.pdf                    # Downloadable resume
├── robots.txt                    # Search & AI crawler directives
├── site.webmanifest              # Web app manifest & shortcuts
├── sitemap.xml                   # XML + image sitemap
├── styles.css                    # Core design system & dark theme
└── vercel.json                   # Headers, CSP, clean URLs & caching
```

---

## Local Run

No package install or build step required:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/` and `http://localhost:8000/projects.html` in your browser.

---

## Deployment

Deploy `main` to Vercel with the custom domain `www.ajaysonidev.site`:

1. Keep `cleanUrls: true` and `trailingSlash: false` enabled via `vercel.json`.
2. Bump cache-busting query strings (`?v=...`) when updating `styles.css`, `portfolio-enhancements.css`, `app.js`, or images under `/assets/` (which are served with `immutable` 1-year caching).
3. Verify `https://www.ajaysonidev.site/sitemap.xml`, `robots.txt`, and `llms.txt` resolve with HTTP `200`.

---

## Validation & Maturity

This is a **production static personal profile and projects website**. It has no backend APIs, ML inference code, or automated test suite.

---

## Important Notes

- Canonical contact email: `officialprofessionalmail@gmail.com`.
- Canonical profiles: [Website](https://www.ajaysonidev.site/) · [GitHub](https://github.com/AjaySoniDev) · [LinkedIn](https://www.linkedin.com/in/ajaysonidev/) · [Instagram](https://www.instagram.com/ajaysonidev/).
- Because `/assets/*` uses `Cache-Control: public, max-age=31536000, immutable`, always bump `?v=` query parameters when replacing static assets.
