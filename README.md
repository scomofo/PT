# Periodic Table · element field guide

Explore all 118 elements, learn to read the table, and compare two atoms side by side.

- **Explore:** search by name, symbol, or atomic number; filter by category; open an element to see its neutral electron arrangement and reference facts.
- **Learn:** four short lessons on element identity, families, periods, and isotopes. Examples highlight the relevant elements; questions explain both correct and incorrect answers. Progress lasts for the current page session and survives switching workspace views.
- **Compare:** choose two elements or use a same-family / same-period preset. Compare proton counts, table position, mass notation, state, and electron configuration.

Use arrow keys to move between table tiles, Home/End for a row's endpoints, and Enter to open details. Escape closes the accessible detail dialog and restores focus. Search Enter opens the first matching element; Escape clears the search. Detached rows continue periods 6 and 7.

## Development

Requires a modern Node runtime (Node 22.18+ supports the TypeScript stripping used by tests; validated with Node 24).

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

`startup.sh` resolves its own checkout directory. The existing Grok preview/deployment integration is retained; the dev script uses its configured preview port. Database and account features are disabled for this app.

For browser acceptance, start the dev server, then:

```sh
node scripts/pt-browser-acceptance.mjs http://127.0.0.1:8080/ /workspace/screenshots
```

The acceptance script uses Playwright Chromium and checks all workspace modes, answer feedback, progress retention, comparison, filters, keyboard navigation, dialog focus, reduced motion, and narrow-screen overflow. Install the Playwright browser if it is not already available. It records external network failures separately from failed application requests.

See [the chemistry review](docs/CHEMISTRY_REVIEW.md) for sources, data conventions, corrections, and remaining limitations, and [validation](docs/VALIDATION.md) for this pass's results.
