<div align="center">

  <img src="assets/readme-banner.svg" alt="SuBZeRo — Independent Android Developer" width="100%">

  <img src="assets/readme-typing.svg" alt="privacy-first Android apps" width="100%">

  # SuBZeRo

  **Independent Android Developer · India**

  Software with purpose. Built with care.

  [![Website](https://img.shields.io/badge/Website-dr--subzero.github.io-1e7a4c?style=for-the-badge&logo=githubpages&logoColor=white)](https://dr-subzero.github.io/)
  [![GitHub](https://img.shields.io/badge/GitHub-Dr--SuBZeRo-181717?style=for-the-badge&logo=github)](https://github.com/Dr-SuBZeRo)

</div>

<img src="assets/readme-divider.svg" width="100%">

## 🌿 About this website

Official portfolio of **SuBZeRo**, an independent Android developer building small, practical, privacy-first apps — offline-first, with no ads, no accounts and no tracking.

**Live website:** https://dr-subzero.github.io/

## 📱 Product catalogue

<img src="assets/readme-divider.svg" width="100%">

<p align="center">
  <a href="https://dr-subzero.github.io/products/margiq/"><img src="https://img.shields.io/badge/MargiQ-v2.3.1-1e7a4c?style=for-the-badge" alt="MargiQ v2.3.1"></a>
  <a href="https://dr-subzero.github.io/products/cashq/"><img src="https://img.shields.io/badge/CashQ-v1.2.0-d8a93c?style=for-the-badge" alt="CashQ v1.2.0"></a>
  <a href="https://dr-subzero.github.io/products/walletq/"><img src="https://img.shields.io/badge/WalletQ-v1.1.0-2b6cb0?style=for-the-badge" alt="WalletQ v1.1.0"></a>
  <a href="https://dr-subzero.github.io/products/certq/"><img src="https://img.shields.io/badge/CertQ-v0.1.0--dev-805ad5?style=for-the-badge" alt="CertQ v0.1.0-dev"></a>
</p>

| Product | Platform | Status | Page |
|---|---|---|---|
| **MargiQ** | Android | v2.3.1 released | [Overview](https://dr-subzero.github.io/products/margiq/) · [Downloads](https://dr-subzero.github.io/products/margiq/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/margiq.html) |
| **CashQ** | Android | v1.2.0 released | [Overview](https://dr-subzero.github.io/products/cashq/) · [Downloads](https://dr-subzero.github.io/products/cashq/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/cashq.html) |
| **WalletQ** | Android | v1.1.0 released | [Overview](https://dr-subzero.github.io/products/walletq/) · [Downloads](https://dr-subzero.github.io/products/walletq/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/walletq.html) |
| **CertQ** | Android | v0.1.0-dev pre-release | [Overview](https://dr-subzero.github.io/products/certq/) · [Downloads](https://dr-subzero.github.io/products/certq/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/certq.html) |
| **StockQ** | Android | In development, no release yet | [Overview](https://dr-subzero.github.io/products/stockq/) · [Downloads](https://dr-subzero.github.io/products/stockq/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/stockq.html) |
| **ClinicQ** | Android | Foundation stage, not clinically validated | [Overview](https://dr-subzero.github.io/products/clinicq/) · [Downloads](https://dr-subzero.github.io/products/clinicq/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/clinicq.html) |
| **Environment Deep Cleaner** | Windows | PowerShell toolkit, Apache-2.0 | [Overview](https://dr-subzero.github.io/products/environment-deep-cleaner/) · [Downloads](https://dr-subzero.github.io/products/environment-deep-cleaner/downloads/) · [Privacy](https://dr-subzero.github.io/privacy/environment-deep-cleaner.html) |

## ✨ Website features

<img src="assets/readme-divider.svg" width="100%">

- **Multi-page portfolio** — home, products catalogue, a page + downloads + privacy policy per app, About and 404.
- **Working app models** — live MargiQ margin/GST/ITC calculator, CashQ denomination counter, WalletQ budget model and CertQ certificate preview.
- **Developer-PC hero** — editor window with file tree, cycling code tabs and an interactive terminal, plus contribution graph, commit timeline and repo tree.
- **Device-adaptive** — layout, terminal and bottom/side bars adapt to Android, iOS, Windows, Mac, Linux, phone, tablet and desktop.
- **Light & dark themes** — fully designed warm-paper light theme and dark theme, with an animated auto/light/dark toggle that follows the system in auto mode.
- **Continuous animation** — code rain, constellation, floating badges, dock, command palette (Ctrl/Cmd+K) and more, lightened to run smoothly without stopping; content never depends on animation to be visible, and reduced-motion is respected.
- **Live release data** — version badges and download pages read the GitHub Releases API, cached in the browser for 30 minutes with static fallbacks, so pages stay correct even if the API is unavailable.
- **SEO & sharing** — canonical URLs, Open Graph/Twitter cards with a 1200×630 PNG preview, JSON-LD, sitemap and robots.txt on every page.
- **Privacy & security** — no cookies, no analytics; Content-Security-Policy and referrer policy on every page; third-party requests (Google Fonts, GitHub icons/API) disclosed in the privacy notice.

## 🎨 Design direction

<img src="assets/readme-divider.svg" width="100%">

Independent-developer theme: a PC/editor window, GitHub tree, terminal and free open source. Dark green-and-gold palette with a designed warm-paper light theme. Hand-built feel, animation-rich, optimised dynamically for phone, tablet, Windows and Mac.

## 🛠 Technology

<img src="assets/readme-divider.svg" width="100%">

Lightweight static site — HTML5, CSS and vanilla JavaScript, hosted on GitHub Pages. No framework, backend, database or build step required to serve it.

## 🗂 Repository structure

<img src="assets/readme-divider.svg" width="100%">

```text
.
├── index.html                  # Home
├── about/                      # About SuBZeRo
├── products/                   # Catalogue + per-app overview/downloads
├── privacy.html                # Website privacy notice
├── privacy/                    # Per-app privacy policies
├── certq/                      # Redirects to /products/certq/
├── assets/
│   ├── style.css               # Site styles, both themes, device variants
│   ├── app.js                  # Animation, terminal, theme, device detection
│   ├── release-versions.js     # Live version badges (30-min cache)
│   ├── products.js             # Download-page release listings
│   ├── profile.svg             # Developer profile artwork
│   └── social-preview.png      # 1200×630 link-preview image
├── favicon.svg
├── sitemap.xml
└── robots.txt
```

## 📜 Licence

<img src="assets/readme-divider.svg" width="100%">

Website content © SuBZeRo. Individual apps are open source under their own repository licences.
