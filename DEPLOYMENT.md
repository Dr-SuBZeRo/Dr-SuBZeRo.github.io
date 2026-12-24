# Deployment

## Hosting

The portfolio is a static website hosted with GitHub Pages at:

- Live site: https://dr-subzero.github.io/
- Repository: https://github.com/Dr-SuBZeRo/Dr-SuBZeRo.github.io

The repository includes `.nojekyll` and a root `index.html`. It does not require a framework build, package installation, backend, or database.

## Publishing

The intended publishing source is the `main` branch at the repository root. Merge approved changes into `main`; GitHub Pages publishes the updated static files.

To confirm or change the publishing source, open **Settings → Pages → Build and deployment** in GitHub and select **Deploy from a branch**, branch `main`, folder `/(root)`. The GitHub Pages settings API is not available through the connected repository tools, so this setting must be checked in the GitHub UI.

## Before publishing

- Confirm the change is merged into `main`.
- Run `python3 scripts/validate_site.py`.
- Check internal links, images, redirects, and the sitemap.
- Check the live site on mobile and desktop after deployment.
- Verify both light and dark themes and reduced-motion behaviour for UI changes.

## Rollback

If a deployment introduces a defect, revert the offending commit or merge a corrective pull request into `main`. Avoid force-pushing the published branch.
