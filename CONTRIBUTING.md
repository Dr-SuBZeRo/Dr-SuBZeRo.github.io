# Contributing

Thank you for taking the time to improve the SuBZeRo portfolio website.

This repository contains the static portfolio at [dr-subzero.github.io](https://dr-subzero.github.io/). It is maintained as a lightweight, privacy-conscious website.

## Before opening a change

- Check existing pages and assets to avoid duplicating work.
- For a substantial change, open an issue first to discuss scope and direction.
- Keep changes focused and explain the user-facing reason.
- Do not include credentials, access tokens, private data, or personal information.

## Development

The site uses HTML5, CSS, vanilla JavaScript, SVG, and static assets. It does not require a package manager, framework, backend, database, or build step.

1. Fork the repository and create a descriptive branch from `main`.
2. Make the smallest complete change that solves the problem.
3. Keep existing URL paths and relative-link behaviour intact unless a route change is intentional.
4. Preserve both light and dark themes, responsive layouts, keyboard access, and reduced-motion support.
5. Prefer local assets and browser-native APIs. Do not add analytics, advertising, tracking, unnecessary cookies, or third-party runtime dependencies.
6. Check the changed pages at mobile and desktop widths.
7. Run the repository validation workflow locally where possible:
   ```bash
   python3 scripts/validate_site.py
   ```
8. Open a pull request against `main`, describing the change, test steps, and any known limitations.

## Content and accessibility

- Use semantic HTML and meaningful heading order.
- Provide useful alternative text for informative images; use empty alt text for decorative images.
- Ensure controls have accessible names and visible focus states.
- Do not communicate important information through colour or animation alone.
- Keep content accurate. Do not claim that a product is released, clinically validated, or supported unless that status is confirmed.
- Update the sitemap when adding, removing, or materially changing public pages.

## Pull request checklist

- [ ] The change is focused and documented.
- [ ] Internal links and asset paths are valid.
- [ ] Mobile and desktop layouts have been checked.
- [ ] Light and dark themes remain usable.
- [ ] Keyboard navigation and reduced-motion behaviour are preserved.
- [ ] No secrets, trackers, ads, or unnecessary external dependencies were introduced.
- [ ] Relevant documentation and sitemap entries are updated.

By contributing, you agree that your contribution is provided under the repository's [LICENSE](LICENSE).
