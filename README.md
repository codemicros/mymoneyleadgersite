# My Money Ledger Website

Production-ready static Next.js marketing website for **My Money Ledger**.

## Stack

- Next.js with static export (`output: "export"`)
- React + TypeScript
- Framer Motion for scroll, hover and 3D-style GPU animation
- Lucide icons for interface icons
- No backend, database, forms or server actions
- No CSS gradients

## Local development

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Production build

```bash
npm run build
```

Next.js creates the static site in the `out/` folder. You can host that folder on GitHub Pages or any static host.

## GitHub Pages

A GitHub Actions workflow is included at `.github/workflows/deploy-pages.yml`.

1. Push this project to a GitHub repository.
2. In GitHub, open **Settings -> Pages**.
3. Choose **GitHub Actions** as the source.
4. Push to `main`.
5. GitHub will build and deploy the `out/` folder.

## Custom domain

`public/CNAME` already contains:

```text
mymoneyledger.codemicros.com
```

Create the required DNS record at your domain provider. For a GitHub Pages project site, a CNAME from `mymoneyledger` to your GitHub Pages hostname is normally the simplest setup. Confirm the exact hostname shown in the repository's GitHub Pages settings.

## App Store release

The App Store button is already designed and visible as **Coming Soon**. When the iOS app is live, edit `lib/site.ts` and set:

```ts
appStoreUrl: "https://apps.apple.com/..."
```

The button will automatically become clickable.

## SEO included

- Semantic headings and internal links
- Unique pages for money-ledger, expense-tracker and income-expense-tracker search intent
- Canonical metadata
- Open Graph and Twitter metadata
- SoftwareApplication, WebSite and FAQ structured data
- `sitemap.xml` generation
- `robots.txt` generation
- Custom domain CNAME
- Descriptive image alt text
- Static HTML output for search-engine crawlability

No site can guarantee a #1 Google ranking. Ranking depends on competition, content authority, backlinks, technical performance, engagement and time. This project provides a strong technical/content foundation without keyword stuffing.

## Legal content note

Privacy and Terms pages are included, but legal text should be reviewed before production release, especially if app data practices, Firebase configuration, analytics, advertising, subscriptions or account deletion behavior change.

## Store assets

The app icon and screenshots were sourced from the live My Money Ledger Google Play listing. Local copies are included so the site does not hot-link Google Play assets.
# mymoneyleadgersite
