<div align="center">

  <img src="assets/readme-banner.svg" alt="SuBZeRo — Independent Android Developer" width="100%">

  <img src="assets/readme-typing.svg" alt="privacy-first Android apps" width="100%">

  # SuBZeRo

  **Independent Android Developer · India**

  Software with purpose. Built with care.

  [![Website](assets/badge-website.svg)](https://dr-subzero.github.io/)
  [![GitHub](assets/badge-github.svg)](https://github.com/Dr-SuBZeRo)

</div>

<img src="assets/readme-divider.svg" width="100%">

## 🌿 About this website

Official portfolio of **SuBZeRo**, an independent Android developer building small, practical, privacy-first apps — offline-first, with no ads, no accounts and no tracking.

**Live website:** https://dr-subzero.github.io/

## 📱 Product catalogue

<img src="assets/readme-divider.svg" width="100%">

<p align="center">
  <a href="https://dr-subzero.github.io/products/margiq/"><img src="assets/badge-margiq.svg" alt="MargiQ v2.3.1"></a>
  <a href="https://dr-subzero.github.io/products/cashq/"><img src="assets/badge-cashq.svg" alt="CashQ v1.2.0"></a>
  <a href="https://dr-subzero.github.io/products/walletq/"><img src="assets/badge-walletq.svg" alt="WalletQ v1.1.0"></a>
  <a href="https://dr-subzero.github.io/products/certq/"><img src="assets/badge-certq.svg" alt="CertQ v0.1.0-dev"></a>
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
├── .github/workflows/validate-site.yml # Pull request and main-branch validation
├── scripts/validate_site.py    # Local link and XML/SVG validation
├── CONTRIBUTING.md             # Contribution workflow and checklist
├── CODE_OF_CONDUCT.md          # Community standards
├── SECURITY.md                 # Private vulnerability reporting
├── DEPLOYMENT.md               # GitHub Pages publishing guide
├── LICENSE
├── favicon.svg
├── sitemap.xml
└── robots.txt
```

## 📜 Licence

<img src="assets/readme-divider.svg" width="100%">

Website content © SuBZeRo. Individual apps are open source under their own repository licences.

## 🤝 Contributing

This is a maintainer-led portfolio repository. Bug reports, accessibility feedback, and focused improvements are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Keep changes privacy-conscious and avoid adding tracking, advertising, unnecessary cookies, or avoidable third-party dependencies.

## 🔐 Security

Please do not publish exploitable vulnerability details in public issues. Follow the private reporting process in [SECURITY.md](SECURITY.md).

## 🌍 Deployment

The site is designed for GitHub Pages from the `main` branch root. See [DEPLOYMENT.md](DEPLOYMENT.md) for publishing and rollback guidance. The connected GitHub tools cannot verify or change the Pages publishing-source setting; confirm it in **Settings → Pages**.

## 🧪 Validation

A lightweight validation script checks local HTML references and parses XML/SVG files:

```bash
python3 scripts/validate_site.py
```

GitHub Actions runs this check on pushes and pull requests targeting `main`.

## 📚 Project policies

- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Contribution guidelines](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Deployment guide](DEPLOYMENT.md)
- [License](LICENSE)
