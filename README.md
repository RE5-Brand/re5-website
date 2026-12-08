# SŮNH site

The driver self-check lives at `/assessment`, and `/` redirects to it (vercel.json).

- `npm run dev`: local at http://localhost:5173/assessment/ (Kit is never posted in dev; the payload logs to the console)
- `npm run check:personas`: the engine checks (every screen and rule)
- `npm run typecheck`, then `npm run build`
- Stage photos: drop files in `src/assessment/stage-photos/` (names in its README)

## Static pages

`privacy.html`, `terms.html` and `waitlist.html` sit at the root and are served as `/privacy`, `/terms` and `/waitlist`.
Each is self-contained: fonts, marks and the field come from `assets/site/`, nothing loads from another site, no cookies.
Preview them with `npm run preview:site` (http://localhost:5180/waitlist.html).

`waitlist.html` is the Masterclass waitlist page, two states on one address. `/waitlist` shows the email box, for anyone
who arrives cold. `/waitlist?joined` shows "You're on the list", and is where the waitlist link in the emails lands. The
form posts to the same Kit form as the self-check, and never from localhost. The headline is the thesis line; the rest of
the wording is the result page's own, from `lib/assessment/copy.ts`. Change it there first.

## Deploy

Vercel builds from this repository (`npm run build`, Node 22 or later). A push to a branch gives a preview address; a push
to `main` goes live.
