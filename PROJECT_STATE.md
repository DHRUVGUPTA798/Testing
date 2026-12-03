# NestFind — PROJECT_STATE.md
_Last updated: Frontend Milestone 1 (foundation + landing page)_

## Approved decisions (from PRD v0.1, D1–D16 treated as approved)
- Roles: tenant + owner only (no admin in MVP). Single repo: `client/` + `server/`.
- JavaScript (not TypeScript). INR (₹), India-focused. Manual testing + a few backend tests later.
- Chat built REST-first, then Socket.IO. JWT in Authorization header (backend phases).

## Frontend design decisions (this milestone)
- Identity: pine green (brand) + warm terracotta (accent) on warm paper background. Fraunces (headings) + DM Sans (body).
- Tailwind v4: design tokens live in `src/index.css` under `@theme`.
- No UI/icon libraries. Icons are inline SVG in `components/ui/Icons.jsx`.
- Property photos: illustrated SVG placeholder until Cloudinary images exist (`PropertyImage`).
- Data access goes through `services/propertyService.js` (mock now, Axios later).

## Stack / versions installed
react 19, react-dom 19, react-router-dom 7, vite 8, @vitejs/plugin-react, tailwindcss 4 + @tailwindcss/vite, oxlint (from Vite template).
Axios is NOT installed yet (added when the backend exists).

## Completed
- Phase 1: PRD.
- Frontend M1: Vite + React + Tailwind + Router setup; Layout, Navbar, Footer, Button, Logo, Icons;
  PropertyCard (+ skeleton, image placeholder); landing page (hero, working search on mock data,
  featured listings with loading/empty/error states, how it works, benefits, CTA).

## Folder structure (client/src)
components/ui (Button, Icons, Logo) · components/layout (Layout, Navbar, Footer)
components/property (PropertyCard, PropertyCardSkeleton, PropertyImage)
components/home (Hero, SearchBar, ListingsSection, HowItWorks, Benefits, CallToAction)
pages (Home, ComingSoon, NotFound) · data/properties.js · services/propertyService.js · utils/format.js

## Commands (run inside client/)
npm install · npm run dev · npm run build · npm run lint · npm run preview

## Known issues / limitations
- /properties, /properties/:id, /login, /register are ComingSoon placeholders.
- Favorite hearts are local state only (not saved).
- Search is client-side on 9 sample listings; real search comes with the backend.
- Navbar "How it works" is a plain anchor (full reload when used from another page).
- Fonts load from Google Fonts (needs internet); fallbacks are defined.
- Not yet tested: real devices, screen readers, Safari/Firefox.

## Next task
Awaiting approval. Suggested: Phase 2 setup (Git/GitHub, MongoDB Atlas, `server/` folder), then
Phase 3 backend foundation — OR build the /properties listing page first if you prefer UI-first.
