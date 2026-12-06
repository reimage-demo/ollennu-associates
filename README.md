# Ollennu & Associates demo

The public site is editable HTML in the project root. The public form and React staff portal use the same dedicated Convex project. The demo accepts fictional submissions. The office phone is the contact route for actual legal assistance.

## Local preview

Run `npm ci` and `npm run preview:dev` from this directory. Open http://127.0.0.1:4173/ or http://127.0.0.1:4173/admin/. Changes to HTML, CSS, JavaScript or JSX take effect on the next build. The public frontend builds with `npm run build:public` and the portal builds with `npm run build:admin`. The header, footer and cookie banner markup is shared from index.html at publish time.

## Deployment

Run `npx convex dev --once` to check and publish the development backend. Run `npx convex deploy` to publish compatible production changes. With Git authentication for reimage-demo, use `bash scripts/deploy.sh` from the project root to build both frontends and push the static artifact to the gh-pages branch. GitHub Pages serves the public site at /ollennu-associates/ and the staff application at /ollennu-associates/admin/. The source branch is main.

The production frontend configuration is public. The development preview overrides PUBLIC_API_URL and VITE_PORTAL_URL. Staff passwords and signing keys belong outside Git. Authorized staff use Convex Auth. Every inbox query and status mutation checks the staff identity. Public signup is disabled after initial staff provisioning.

## Content and design

The original site inventory, source URLs, Google profile notes and review excerpts are in research/. The demo uses the header blue (#111F45) and white with the logo’s sampled gold (#F2C540) for accents, with locally hosted Bricolage Grotesque with positive letter spacing throughout. Primary actions follow the specific pill-button instructions in design.md. The demo requests no search indexing while the original business site remains online.

The contact page shows the office hours published on the original site. Google displays 24-hour availability. The footer's email link and legacy policy contact agree on jeremiah.ollennu@ctlawprime.com. The original site also displays a Gmail address. Both are documented in the inventory.
