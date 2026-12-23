<div align="center">

  <img src="assets/social-preview.svg" alt="SuBZeRo — Independent Android Developer" width="100%">

  # SuBZeRo

  **Independent Android Developer**

  Thoughtful software. Private by design. Built with care.

  [![Website](https://img.shields.io/badge/Website-dr--subzero.github.io-48d7e8?style=for-the-badge&logo=githubpages&logoColor=white)](https://dr-subzero.github.io/)
  [![GitHub](https://img.shields.io/badge/GitHub-Dr--SuBZeRo-181717?style=for-the-badge&logo=github)](https://github.com/Dr-SuBZeRo)

</div>

---

## About this website

This repository contains the official portfolio website of **SuBZeRo**, an independent Android developer focused on building practical applications with thoughtful interfaces, dependable engineering and respect for user privacy.

The site presents the developer profile, featured applications, a full product catalogue, product-specific information pages, GitHub release downloads, engineering principles and technology choices. **SuBZeRo is the developer identity**; each application keeps its own name and identity.

**Live website:** https://dr-subzero.github.io/

## Product catalogue

The website now includes a dedicated [Products page](https://dr-subzero.github.io/products/) covering all seven current software projects:

| Product | Platform | Current status | Product page |
|---|---|---|---|
| **MargiQ** | Android | v2.3.1 released | [Overview](https://dr-subzero.github.io/products/margiq/) · [Downloads](https://dr-subzero.github.io/products/margiq/downloads/) |
| **CashQ** | Android | v1.2.0 released | [Overview](https://dr-subzero.github.io/products/cashq/) · [Downloads](https://dr-subzero.github.io/products/cashq/downloads/) |
| **WalletQ** | Android | v1.0.1 released | [Overview](https://dr-subzero.github.io/products/walletq/) · [Downloads](https://dr-subzero.github.io/products/walletq/downloads/) |
| **StockQ** | Android | Development; no published release | [Overview](https://dr-subzero.github.io/products/stockq/) · [Downloads](https://dr-subzero.github.io/products/stockq/downloads/) |
| **ClinicQ** | Android | Early development; no published release | [Overview](https://dr-subzero.github.io/products/clinicq/) · [Downloads](https://dr-subzero.github.io/products/clinicq/downloads/) |
| **Environment Deep Cleaner** | Windows | Scripts committed; no published release | [Overview](https://dr-subzero.github.io/products/environment-deep-cleaner/) · [Downloads](https://dr-subzero.github.io/products/environment-deep-cleaner/downloads/) |
| **CertQ** | Android | Active development; `v0.1.0-dev` debug pre-release available for evaluation; no production release | [Overview](https://dr-subzero.github.io/certq/) · [Downloads](https://dr-subzero.github.io/certq/downloads/) · [Privacy](https://dr-subzero.github.io/certq/privacy/) |

The homepage continues to feature the three released Android products. CertQ is presented as an active pre-release project with the `v0.1.0-dev` debug APK available for evaluation; StockQ and ClinicQ remain development projects in the full catalogue with their status clearly identified. Environment Deep Cleaner is listed as a Windows desktop utility project.

Each product has a dedicated information page and a version/download page. Download pages query the public GitHub Releases API at runtime, list published releases and their attached assets, and link directly to the original release files. APK and AAB files are identified as separate Android distribution formats. Projects without published GitHub Releases are not shown as if downloadable release builds exist.

## Website features

- **Developer portfolio** — introduction, profile and direct GitHub links.
- **Product catalogue** — one listing for Android apps and desktop utilities, with explicit release/development status.
- **Product pages** — individual pages with documented purpose, capabilities, repository, privacy and status links, including the CertQ pre-release page.
- **Version downloads** — release history loaded from each repository's GitHub Releases API, with direct asset links.
- **Animated hero visual** — profile image at the centre, with application icons following animated orbital paths.
- **Engineering principles** — privacy, offline-minded design, accessibility and transparent development.
- **Technology overview** — tools and engineering practices used across projects.
- **Responsive navigation** — desktop navigation and a collapsible mobile menu.
- **Motion accessibility** — respects the visitor's reduced-motion preference.
- **Search and sharing metadata** — page descriptions, canonical URLs, social preview and structured developer information.

## Design direction

The website uses a dark navy visual foundation with cyan and blue accents, clear typography, restrained glow effects and responsive layouts. The goal is a professional developer portfolio that works well on both mobile and desktop screens.

The profile image and application artwork are loaded from GitHub-hosted assets. Typography is served through Google Fonts.

## Technology

This is a lightweight static website built with:

- HTML5 for semantic page structure.
- CSS for layout, responsive behaviour, visual effects and animations.
- Vanilla JavaScript for mobile navigation, scroll-based reveal effects and dynamic GitHub release listings.
- GitHub Pages for hosting and deployment.

There is no frontend framework, application backend, database or build system required for the website.

## Repository structure

```text
.
├── index.html                 # Main developer portfolio
├── privacy.html               # Website privacy notice
├── certq/
│   ├── index.html              # CertQ pre-release product information
│   ├── downloads/index.html    # Live GitHub Releases listing
│   └── privacy/index.html      # CertQ pre-release privacy notice
├── products/
│   ├── index.html              # Full product catalogue
│   └── <product>/              # Product details and downloads pages
├── assets/
│   ├── favicon.svg             # Browser and bookmark icon
│   ├── social-preview.svg      # Link-sharing preview artwork
│   ├── products.css           # Product catalogue and page styles
│   └── products.js            # GitHub Releases API integration
├── LICENSE                    # Website source licence
└── README.md                  # Project documentation
```

## Run locally

No package installation or compilation is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Dr-SuBZeRo/Dr-SuBZeRo.github.io.git
   cd Dr-SuBZeRo.github.io
   ```

2. Start a local static server (Python 3):

   ```bash
   python -m http.server 8000
   ```

3. Open **http://localhost:8000** in your browser.

You can also open `index.html` directly, but a local server is preferable when checking page behaviour.

## Deployment

The site is published using GitHub Pages.

For branch-based deployment:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Select the `main` branch and the `/(root)` folder.
4. Save the settings and wait for the deployment to finish.
5. Open the published site and check the result on mobile and desktop.

**Live URL:** https://dr-subzero.github.io/

See the [GitHub Pages documentation](https://docs.github.com/en/pages) for hosting and deployment details.

## Privacy

The website is a static portfolio and does not provide user accounts, a database or a server-side application. This repository does not intentionally add advertising, analytics SDKs or tracking scripts.

Some presentation assets and fonts are requested from third-party hosts, including GitHub and Google Fonts. Those services may receive normal connection information when a visitor's browser loads those resources. GitHub Pages hosting may also process technical request information under GitHub's policies.

Read the [website privacy notice](privacy.html).

> The website privacy notice applies to this portfolio only. Each Android application should publish its own accurate privacy policy based on the data it actually handles before distribution.

## Feedback

Found an issue or have an improvement to suggest?

- [Report a website issue](https://github.com/Dr-SuBZeRo/Dr-SuBZeRo.github.io/issues)
- [Browse the source code](https://github.com/Dr-SuBZeRo/Dr-SuBZeRo.github.io)
- [Visit the developer profile](https://github.com/Dr-SuBZeRo)

## Licence

The website source is distributed under the [MIT License](LICENSE), unless otherwise noted. Third-party application icons, profile imagery, fonts and other referenced assets remain subject to their respective owners' terms and licences.

---

<div align="center">

  **SuBZeRo** · Independent Android Developer

  [Website](https://dr-subzero.github.io/) · [GitHub](https://github.com/Dr-SuBZeRo)

</div>
