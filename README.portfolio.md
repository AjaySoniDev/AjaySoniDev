<h1 align="center">Ajay Soni — Personal Portfolio Website</h1>

<p align="center">
  <strong>Canonical personal portfolio gateway deployed at <a href="https://www.ajaysonidev.site/">ajaysonidev.site</a></strong><br>
  Static HTML/CSS/JS site with obsidian dark UI (`#0b0c0e`), structured SEO/JSON-LD, AI crawler guidance (`llms.txt`), interactive lightbox &amp; card effects, curated projects gallery, and downloadable resume.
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
  <a href="#features">Features</a> ·
  <a href="#featured-projects">Projects</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#deployment">Deployment</a>
</p>

---

## Overview

This document covers the **personal portfolio website** housed inside the `AjaySoniDev` repository and deployed on Vercel at [`https://www.ajaysonidev.site/`](https://www.ajaysonidev.site/). The root [`README.md`](README.md) is reserved specifically for the GitHub profile page.

It is a zero-build, zero-runtime-dependency static site focused on fast loading, clean obsidian dark aesthetics (`#0b0c0e`), strong search-engine and AI-crawler discoverability (`JSON-LD`, `sitemap.xml`, `robots.txt`, `llms.txt`), and accessible progressive enhancement.

```text
Visitor / Recruiter / Crawler
  ↓
Vercel Edge (www.ajaysonidev.site)
  ├── Security & Cache Headers (vercel.json)
  ├── Canonical profile gateway (index.html)
  ├── Selected projects gallery (projects.html)
  ├── Downloadable Resume (Resume.pdf)
  └── Discovery metadata (llms.txt, robots.txt, sitemap.xml, site.webmanifest)
```

---

## What This Repo Contains

| Area | What is included |
|---|---|
| Profile gateway | `index.html` — centered avatar/status indicator, headline, one-click email copy, 7 link cards (`Projects`, `GitHub`, `LinkedIn`, `Download Resume`, `DevArise Platform`, `Email`, `Instagram`), accessible featured-image lightbox, social footer, and Schema.org `@graph` JSON-LD (`Person`, `WebSite`, `ProfilePage`). |
| Projects page | `projects.html` — dedicated curated gallery showcasing 10 selected repositories ordered from flagship to foundational, with scroll progress bar, staggered card reveals, and social footer. |
| Stylesheets | `styles.css`, `portfolio-enhancements.css`, and `desktop-responsive.css` — obsidian dark theme, glass/spotlight card styling, ambient glows, and responsive desktop/mobile layouts. |
| Progressive enhancement JS | `app.js` — dark-theme lock (`#0b0c0e`), clipboard copy with fallback and toast feedback, accessible lightbox dialog (Escape/backdrop close &amp; focus return), scroll-progress hairline, `IntersectionObserver` reveals, pointer ambient glow, subtle 3D card tilt (fine pointer only), and `prefers-reduced-motion` support. |
| Resume &amp; brand assets | `Resume.pdf`, `profile-search-icon.png`, `favicon.png`, and `assets/` (profile photo, featured image, official Gmail/Instagram/DevArise/PDF/Projects SVGs, plus `ICON_SOURCES.md` attribution). |
| SEO &amp; PWA metadata | `llms.txt`, `robots.txt` (explicitly allowing major search and AI crawlers), `sitemap.xml` (with image sitemap metadata), and `site.webmanifest` (installable web app metadata + GitHub/LinkedIn shortcuts). |
| Edge configuration | `vercel.json` — `cleanUrls: true`, immutable caching for `/assets/*`, CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, and permanent `/favicon.ico` → `/profile-search-icon.png` redirect. |

---

## Implemented Pages

| Route | File | Purpose |
|---|---|---|
| `/` | `index.html` | Canonical profile landing page, contact/social links, DevArise link, Resume download, and featured image viewer. |
| `/projects` | `projects.html` | Selected project showcase ordered from flagship to foundational. |
| `/Resume.pdf` | `Resume.pdf` | Direct downloadable PDF resume (`Ajay-Soni-Resume.pdf`). |

---

## Featured Projects

Listed on `projects.html` (ordered from top priority to foundational):

| # | Project | Category | Summary |
|---:|---|---|---|
| 1 | [`VeriTrustLab-Security`](https://github.com/AjaySoniDev/VeriTrustLab-Security) | Flagship security | Email threat detection, infrastructure analysis, forensic intelligence, and provenance-aware evidence workflows. |
| 2 | [`VXN-RAMNet`](https://github.com/AjaySoniDev/VXN-RAMNet) | Research prototype | GPS-free visual route-memory research prototype for constrained camera-only route learning and recognition. |
| 3 | [`VisionX`](https://github.com/AjaySoniDev/VisionX) | Evidence site | Judge-facing SIH 2026 evidence site for the assistive wearable vision concept backed by VXN-RAMNet research artifacts. |
| 4 | [`AI-DS-100`](https://github.com/AjaySoniDev/AI-DS-100) | Project lab | Structured notebook-based applied AI and Data Science project collection with 78 bundles across three difficulty tracks. |
| 5 | [`AdversarialPrompt-Scanner`](https://github.com/AjaySoniDev/AdversarialPrompt-Scanner) | AI security | Prompt-injection and adversarial-prompt scanning workflow for protecting downstream LLM interactions. |
| 6 | [`PerceptronX-Lib`](https://github.com/AjaySoniDev/PerceptronX-Lib) | Learning library | Custom Python perceptron learning library covering gradient descent, scaling, prediction, and evaluation fundamentals. |
| 7 | [`AutoML-Tool`](https://github.com/AjaySoniDev/AutoML-Tool) | ML tool | Guided Python Shiny prototype for tabular ML preprocessing, encoding, polynomial features, model comparison, and prediction. |
| 8 | [`AutoEDA-Tool`](https://github.com/AjaySoniDev/AutoEDA-Tool) | EDA tool | Interactive R Shiny app for CSV upload, summary statistics, IQR outlier detection, density plots, and Pearson correlation. |
| 9 | [`Weather-Sense-ML`](https://github.com/AjaySoniDev/Weather-Sense-ML) | Desktop ML | Cross-language C Win32 GUI and Python Random Forest weather classifier with subprocess inference and in-memory history. |
| 10 | [`Num-Guess-C`](https://github.com/AjaySoniDev/Num-Guess-C) | First project | Native Unicode Win32 number-guessing game in C with validation, hints, attempt-based scoring, and restart state. |

---

## Features

| Area | Current Implementation |
|---|---|
| Technical focus | Applied AI/ML, computer vision, practical ML systems, agentic/tool-using AI systems, Python/R/C/JavaScript engineering, and SAS Visual Statistics. |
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
Jump to /projects (10 prioritized repositories) OR Download Resume.pdf OR visit GitHub / LinkedIn / DevArise / Instagram
```

---

## Architecture

```mermaid
flowchart TD
  VISITOR["Visitor / Search Engine / AI Crawler"] --> VERCEL["Vercel Edge (www.ajaysonidev.site)"]
  VERCEL --> HDR["CSP + Security + Cache Headers (vercel.json)"]
  VERCEL --> HOME["index.html (Profile Gateway + JSON-LD)"]
  VERCEL --> PROJ["projects.html (10 Prioritized Projects)"]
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
2. **Icon attribution** — third-party brand icon origins (Google Gmail, Meta Instagram, Adobe PDF guidelines, Google Material Design Icons) are tracked in [`assets/ICON_SOURCES.md`](assets/ICON_SOURCES.md).
3. **Static site scope** — this repository contains no backend server, database, analytics tracker, or runtime secrets.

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
├── portfolio-enhancements.css    # Visual polish, spotlight & animation styles
├── profile-search-icon.png       # Primary 96x96 search/favicon icon
├── projects.html                 # Prioritized projects page
├── README.md                     # GitHub profile README
├── README.portfolio.md           # Portfolio website documentation (this file)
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

Open `http://localhost:8000/` (and `http://localhost:8000/projects.html`) in your browser.

---

## Deployment

Deploy `main` to Vercel with the custom domain `www.ajaysonidev.site`:

1. Keep `cleanUrls: true` and `trailingSlash: false` enabled via `vercel.json`.
2. Bump cache-busting query strings (`?v=...`) when updating `styles.css`, `app.js`, or images under `/assets/` (which are served with `immutable` 1-year caching).
3. Verify `https://www.ajaysonidev.site/sitemap.xml`, `robots.txt`, and `llms.txt` resolve with HTTP `200`.

---

## Validation & Maturity

This is a **production static personal profile site**. It has no backend APIs, ML inference code, or automated test suite.

---

## Important Notes

- Canonical contact email: `officialprofessionalmail@gmail.com`.
- Canonical profiles: [Website](https://www.ajaysonidev.site/) · [GitHub](https://github.com/AjaySoniDev) · [LinkedIn](https://www.linkedin.com/in/ajaysonidev/) · [Instagram](https://www.instagram.com/ajaysonidev/).
- Because `/assets/*` uses `Cache-Control: public, max-age=31536000, immutable`, always update `?v=` query parameters when replacing assets.
