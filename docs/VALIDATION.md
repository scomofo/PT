# Validation · 2 October 2026

## Passed

- Clean dependency installation: `npm ci --ignore-scripts --no-audit --no-fund`.
- `npm run lint` and `npm run typecheck`.
- `npm test`: 197 scaffold/script tests, 55 connector/auth tests, and 5 chemistry tests; **257 passed, 0 failed**.
- `npm run build`: client, SSR, and Vercel production output generated successfully. Existing nonfatal dependency bundling warnings remain.
- Playwright acceptance on both dev and production output:
  - 118 element controls; arrow navigation across gaps; Enter to open; focus trap; Escape and focus restoration.
  - Search Enter, trimmed queries, explicit zero-result feedback, resets, category filtering, and previous/next stepping.
  - All four lessons; incorrect-answer explanations; retry; locked feedback; progress and endpoint controls.
  - Arbitrary comparison selectors, presets, isotope-mass notation, comparison from a detail drawer, and progress retained after switching views.
  - First/last element bounds and reduced-motion preference.
  - Explore, Learn, and Compare at 390 px with no document overflow.
- Dev and built smoke screenshots show visible content at 1280×800 and 390×844. Built body hashes, titles, and viewport verdicts match the dev baseline (`divergesFromBaseline: false`). Screenshots were visually inspected.

## Environment-limited checks

The raw smoke script exits nonzero because this execution environment blocks two external requests: Google Fonts CSS and `https://grok.com/grok-app-builder/extensions.js`. Both runs recorded `net::ERR_EMPTY_RESPONSE` for these resources. No failed application-origin requests or uncaught page errors were observed. Font fallbacks render correctly; the platform branding script is retained. This does **not** establish that those external integrations work on an unrestricted deployment.

The agent-browser CLI failed to start its daemon twice. Browser interactions were therefore verified with the repository's Playwright acceptance script; no application interactions or internal requests were mocked.

## Reproduction

Run the commands in README.md. With the dev server up:

```sh
node scripts/pt-browser-acceptance.mjs http://127.0.0.1:8080/ /workspace/screenshots
node scripts/browser-smoke.mjs http://127.0.0.1:8080/ /workspace/screenshots/pt-preview.png
```

After a fresh production build:

```sh
npm run preview:restart
node scripts/pt-browser-acceptance.mjs http://127.0.0.1:8081/ /workspace/screenshots/pt-built
node scripts/browser-smoke.mjs http://127.0.0.1:8081/ /workspace/screenshots/pt-built.png --baseline /workspace/screenshots/pt-preview.json
```

A reviewable branch is prepared; deployment and merge are separate from this validation.
