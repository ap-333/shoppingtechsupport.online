# Shopping Tech Support

Website for https://shoppingtechsupport.online, an independent online shopping
assistance service. Parent company: AERONOVA GLOBAL.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS and Lucide icons.

## Run it

Requires Node.js 22.18 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development at http://localhost:3000 |
| `npm run build` | Exports the finished site to `out/` |
| `npm start` | Serves `out/` locally |
| `npm run typecheck` | TypeScript check |
| `npm run lint` | ESLint |
| `npm run check:launch` | Lists business details still missing |

## Before launch

`npm run check:launch` must pass. It fails while any value in `legalDetails`
(`src/config/business.ts`) is `null`. Until then the legal pages show a
highlighted "To be confirmed before launch" marker in each gap. Enter confirmed
facts only.

Also:

- [ ] Have a lawyer review the five legal pages. They are drafts, not legal advice.
- [ ] Confirm that phone staff follow what the site promises: no requests for
      passwords, codes or card numbers, and no remote access to devices.
- [ ] Confirm that phone staff can take privacy requests. The privacy pages say so.
- [ ] Check Google Ads eligibility before spending. Google's "Other restricted
      businesses" policy restricts ads for third-party consumer technical
      support. Good disclosures do not remove that restriction.

## Where things are

| Path | Contents |
| --- | --- |
| `src/config/business.ts` | Name, phone number, parent company, legal details |
| `src/config/navigation.ts` | Header, footer and sitemap routes |
| `src/config/tracking.ts` | Tracking integration points |
| `src/content/` | Services, FAQ, helpdesk topics and technical guides |
| `src/components/` | Shared components |
| `src/app/` | Pages, sitemap, robots and social image |
| `src/lib/` | Metadata, search and consent |
| `src/components/scene.tsx` | Animated service illustrations |
| `src/styles/globals.css` | Colors, type, base styles and animation |

The phone number lives only in `business.ts`. `check:launch` reports any file
that types it in directly.

## Search engines

- Each page describes itself once in a `page` object, which feeds its title,
  description, canonical address, breadcrumb and structured data.
- `src/config/navigation.ts` lists the sitemap pages. Change `updated` when a
  page's wording changes in a meaningful way.
- Legal pages stay out of search results and the sitemap until every value in
  `legalDetails` is filled in. They are then included automatically.
- To verify ownership, add `GOOGLE_SITE_VERIFICATION` or
  `BING_SITE_VERIFICATION` as repository variables and run the workflow again.
- Structured data must only state confirmed facts. Never add ratings, reviews,
  hours, prices or an address that isn't real and shown on the site.

## Tracking

Copy `.env.example` to `.env.local`. All IDs are empty by default and nothing
loads until one is set. Rebuild after changing them.

- With an ID set, visitors see a consent banner. Tags load only if they accept.
- Global Privacy Control is always treated as an opt-out.
- Privacy and opt-out page wording changes with these settings. Review it when
  you switch tracking on, particularly if you add tags through Tag Manager.
- Tapping a phone link sends `phone_link_click`. This is not a completed call, so
  do not import it as a call conversion.
- To count real calls, create a "Calls from a website" conversion in Google Ads
  and set `NEXT_PUBLIC_GOOGLE_ADS_ID` and `NEXT_PUBLIC_GOOGLE_ADS_CALL_LABEL`.
  Google then shows consenting ad visitors a forwarding number.

## Deploy

The site is exported as plain files and hosted on GitHub Pages at
https://shoppingtechsupport.online.

Every push to `main` runs `.github/workflows/deploy.yml`, which type-checks,
lints, builds and publishes `out/`. A failed check leaves the live site as it was.

To switch on tracking, add the matching name from
`.env.example` under Settings > Secrets and variables > Actions > Variables, then
run the workflow again. These values are public in the finished site.

GitHub Pages can't send custom security headers. Put a CDN in front of the site
if you need them.
