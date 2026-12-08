# Periodic Table · element field guide

An interactive periodic table for exploring all 118 elements, learning to
read the table, and comparing two atoms side by side. Built with React 19,
TanStack Start, Vite and Tailwind CSS 4. Database and account features are
disabled for this app; lesson progress lasts for the current page session.

## The three workspaces

### Explore

- Search by name, symbol, or atomic number. Search has spelling aliases,
  explicit zero-result feedback, and a reset that clears both the search
  and the category filter. Pressing Enter in search opens the first
  matching element; Escape clears the search.
- Filter by category, and open any element to see its neutral electron
  arrangement (a shell diagram showing counts) and reference facts. The
  detail view is a Radix Dialog: focus is contained while it is open,
  Escape dismisses it, and focus returns to the tile that opened it. Each
  element's drawer links to its Royal Society of Chemistry entry.
- The detached lanthanide and actinide rows continue periods 6 and 7, as
  labelled in the table.

### Learn

Four short lessons on element identity, families, periods, and isotopes.
Examples highlight the relevant elements in the table; questions explain
both correct and incorrect answers, with retry. Progress lasts for the
current page session and survives switching between workspace views.

The lessons teach the distinctions the data follows:

- Atomic number counts protons; a neutral atom's electron count equals its
  proton count. Ion formation changes electrons; isotopes change neutrons.
- Relative atomic weight has no unit and describes an isotope mixture — it
  must not be rounded to infer the neutron count of an unspecified isotope.
  A single bracketed integer is an isotope mass number.
- Shell diagrams show counts, not trajectories, scale, or quantum orbitals,
  and outermost-shell counts are not presented as a universal rule for
  valence or ion charge.

### Compare

Choose two elements, or use a same-family / same-period preset. The
comparison covers proton counts, table position, mass notation, state, and
electron configuration. You can also start a comparison from an element's
detail drawer, and step through elements by atomic number with the
endpoint controls disabled at hydrogen and oganesson.

## Keyboard and accessibility

- Arrow keys move between table tiles spatially, including across the gaps
  in the table; Home/End jump to a row's endpoints; Enter opens details.
- Escape closes the detail dialog and restores focus.
- The table is a named group of native buttons with roving focus, and the
  keyboard instructions are visible on the page.
- Reduced-motion preferences and narrow screens are covered by the browser
  acceptance checks below.

## Data conventions

Element data lives in `src/lib/elements.ts`; the lessons and their checks
live in `src/lib/chemistry-learning.ts`. The conventions are documented in
[docs/CHEMISTRY_REVIEW.md](docs/CHEMISTRY_REVIEW.md):

- Rounded mass values follow the CIAAW abridged atomic weights (2024) —
  argon is 39.95, zirconium is 91.222. Bracketed isotope mass numbers
  follow the IUPAC table dated 4 May 2022 (technetium [97], hassium [269],
  meitnerium [277], flerovium [290]).
- State values use the dataset's STP convention, labelled in the app as
  0 °C and 100 kPa. States for elements from Z = 100 are marked predicted;
  unknown values stay unknown.
- Electron arrangements for Z = 104–118 are marked as predictions, and
  sources can differ; the original configurations are retained rather than
  silently replaced.
- Reference values are rounded, and uncertainties/intervals are not
  displayed. Discovery dates retain the original dataset and may
  distinguish first reports from confirmed discoveries differently across
  sources.

The chemistry review also records the reference corrections made in the
October 2026 pass (oxygen's crustal abundance, carbon's allotropes,
fluorine vs fluorine compounds, oganesson's status) and the limits of that
review: it checks internal consistency and corrects source-verified errors;
it is not a certification of every historical anecdote or predicted
heavy-element property.

## Development

Requires a modern Node runtime — Node 22.18+ supports the TypeScript
stripping used by the tests; the app was validated with Node 24.

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

Development prefers port 8080, but no port is mandatory. `startup.sh`
resolves its own checkout directory and starts `npm run dev` in the
background; on Windows, use `node scripts/dev-server.mjs`. Port selection
is shared by startup and direct `npm run dev`:

1. An explicit `PORT`, CLI `--port`, or `DEV_PORT` wins. Overrides must be
   integers from 1 to 65535, and an occupied explicit port fails clearly
   rather than silently moving.
2. Without an override, a healthy saved server belonging to this checkout
   is reused (verified by a token tied to the repository path — a generic
   HTTP 200 or stale PID is not enough).
3. Otherwise ports are scanned from the preferred port through 50 above
   it, and Vite is started with `--strictPort` so a bind race errors
   instead of changing the serving port.

Runtime state is gitignored under `.grok/`; inspect `.grok/dev.log` if a
background child fails to start. See
[docs/dev-launcher.md](docs/dev-launcher.md) for the full launcher
contract. The existing Grok preview/deployment integration is retained;
database and account features are disabled for this app, so the build's
migration step has no app schema to apply.

## Tests and validation

`npm test` runs three groups:

- Node tests over `scripts/**/*.test.mjs` — the dev launcher, port
  selection, preview handling, PWA plugin, migration planning, auth
  invariant and related tooling.
- TypeScript tests (via Node's type stripping) for app data and the auth
  gate.
- `npm run test:chemistry` — the chemistry regression suite. It visits all
  118 entries: contiguous/unique atomic numbers and symbols, shell
  capacities, total electrons, shell-by-shell agreement with the stated
  configurations (including noble-gas cores), and valid, unique table
  positions. Focused assertions cover the corrected reference values,
  search aliases, keyboard gaps and boundaries, and every lesson example
  and highlight.

The recorded results of the October 2026 validation pass are in
[docs/VALIDATION.md](docs/VALIDATION.md): 257 tests passed, 0 failed
(197 scaffold/script, 55 connector/auth, 5 chemistry), with lint,
typecheck and the production build green.

### Browser acceptance

With the dev server running:

```sh
node scripts/pt-browser-acceptance.mjs http://127.0.0.1:8080/ /workspace/screenshots
```

The script uses Playwright Chromium and checks all 118 element controls,
arrow navigation across gaps, Enter to open, the focus trap, Escape and
focus restoration, search behaviour, category filtering, previous/next
stepping, all four lessons with incorrect-answer explanations and locked
feedback, comparison selectors and presets, isotope-mass notation,
progress retained after switching views, first/last element bounds,
reduced motion, and Explore/Learn/Compare at 390 px with no document
overflow. It records external network failures separately from failed
application requests. Install the Playwright browser first if it is not
already available.

The validation doc is candid about environment limits: in the sandbox
where the pass ran, two external requests (Google Fonts CSS and the Grok
app-builder extension script) were blocked, so the raw smoke script exited
nonzero even though no application-origin request failed. That does not
establish that those external integrations work on an unrestricted
deployment.

A separate GitHub Actions workflow, **Dev launcher**, runs the launcher
and preview test files on Linux and native Windows (Node 24) when
`startup.sh`, `package.json`, `scripts/**` or the workflow itself changes.

## Files

```text
src/routes/index.tsx          the single-page app route
src/components/
  periodic-table.tsx          table layout and keyboard navigation
  element-cell.tsx            one element tile
  element-detail.tsx          detail dialog (facts, shell diagram, RSC link)
  shell-diagram.tsx           electron shell counts diagram
  learning-panel.tsx          the four lessons and their questions
  compare-panel.tsx           two-element comparison and presets
  category-styles.ts          category colours
  table-chrome.tsx            search, filters and surrounding UI
src/lib/elements.ts           the 118-element dataset
src/lib/chemistry-learning.ts lessons, examples and question data
src/lib/chemistry-learning.test.ts  chemistry regression suite
scripts/pt-browser-acceptance.mjs   Playwright acceptance checks
scripts/dev-server.mjs        background dev launcher
scripts/dev-ports.mjs         shared port selection
scripts/with-app-env.mjs      environment wrapper used by npm scripts
startup.sh                    checkout-resolving dev startup
docs/CHEMISTRY_REVIEW.md      sources, conventions, corrections, limitations
docs/VALIDATION.md            the October 2026 validation results
docs/dev-launcher.md          launcher and port-selection contract
vercel.json                   deployment configuration
```

The rest of `src/lib/` (auth, app-data, multiplayer, og) and `server/` are
the retained app-builder scaffold the field guide was built inside; the
chemistry app itself uses the components and data files above, with
database and account features disabled.
