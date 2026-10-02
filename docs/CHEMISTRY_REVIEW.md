# Chemistry and code review · 2 October 2026

This pass adds four beginner lessons, contextual table highlights, and side-by-side comparison. It checks the reference data for internal consistency and corrects specific source-verified errors. It is not a claim that every historical anecdote or every predicted heavy-element property has been independently certified.

## Reference corrections

- Oxygen is the most abundant element in Earth's crust by mass, not the second most abundant. Carbon's allotropes are different structures of one element, not different forms of a single atom.
- Fluorine copy distinguishes elemental fluorine from fluorine-containing compounds. Gallium's melting point is described without suggesting a handling activity. Time-sensitive rhodium price language has been removed. Oganesson is described as a group-18 element with unmeasured bulk properties, rather than an experimentally established gas.
- Rounded mass values follow the [CIAAW abridged atomic weights, 2024](https://www.ciaaw.org/abridged-atomic-weights.htm) where updated in this pass. Argon is 39.95; zirconium is 91.222. Additional overly precise legacy values were aligned with the abridged table. Gadolinium's abridged value remains 157.25, despite its more precise full standard-weight revision.
- Bracketed isotope mass numbers follow the [IUPAC 4 May 2022 table](https://iupac.org/wp-content/uploads/2022/07/IUPAC_Periodic_Table-04May22_CRA.pdf). Corrections: technetium [97], hassium [269], meitnerium [277], flerovium [290]. These are a dated reference convention, not a claim of the latest isotope half-life assessment.

## Learner-facing precision

Atomic number counts protons; neutral electron count equals proton count. Ion formation changes electrons. Isotopes change neutrons. Relative atomic weight has no unit and represents an isotope mixture; it must not be rounded to infer the neutron count of an unspecified isotope. A single bracketed integer is an isotope mass number.

State values retain the original dataset's STP convention, now explicitly labelled 0 °C and 100 kPa. Heavy-element states from Z = 100 are marked predicted; unknown values remain unknown. Electron arrangements for Z = 104–118 are explicitly marked predictions, and sources can differ. Shell diagrams show counts, not trajectories, scale, or quantum orbitals. Counts of outermost-shell electrons are not presented as a universal rule for valence or ion charge.

Blocks and category boundaries are table conventions. The detached lanthanide and actinide rows continue periods 6 and 7. Lawrencium is in the actinide row while its predicted configuration includes a 7p electron. Palladium is in period 5 although its neutral ground-state configuration has no fifth-shell electrons. General trends are explained with exceptions rather than absolute claims.

Sources for these distinctions include [IUPAC's table conventions](https://iupac.org/what-we-do/periodic-table-of-elements/), the [RSC oxygen entry](https://periodic-table.rsc.org/element/8/oxygen), and the [RSC lawrencium entry](https://periodic-table.rsc.org/element/103/lawrencium). The element drawer links directly to each RSC entry for deeper reading. Original configurations are retained for the predicted superheavy elements; disagreement between models is not resolved by silently choosing a new configuration.

## Code findings and changes

- Replaced the modal-like custom drawer with Radix Dialog: modal focus containment, Escape dismissal, scroll locking, and restoration to the opening control.
- Replaced incomplete ARIA grid semantics with a named group of native buttons. Added roving focus and spatial arrow navigation, Home/End, and visible keyboard instructions.
- Added search Enter/Escape behaviour, spelling aliases, explicit zero-result feedback, and a reset that clears both search and category. Prevented the default Enter action from closing freshly opened search details.
- Added atomic-number stepping with disabled endpoint controls and comparison presets.
- Fixed the package-lock mismatch that caused `npm ci` to fail.
- Documented the existing connector token fallback's intentionally empty catch; removed an obsolete lint suppression.
- Isolated PWA unit fixtures from the real app's on-disk share-card identity. The tests previously expected mock titles but read `Periodic Table` from the checkout instead.
- Made browser smoke resolve brand assets relative to its checkout rather than assuming `/workspace`.
- Made startup resolve its own checkout directory; platform assets, branding, auth-off setting, and deployment integration are retained.

## Coverage

The chemistry regression suite visits all 118 entries: contiguous/unique atomic numbers and symbols; shell capacities; total electrons; shell-by-shell agreement with configurations (including noble-gas cores); valid and unique table positions. Focused assertions cover corrected reference values, search aliases, keyboard gaps and boundaries, and all lesson examples/highlights.

Lesson progress is session-only. Reference values are rounded and uncertainties/intervals are not displayed; follow the CIAAW link for full precision. Discovery dates retain the original dataset and may distinguish first reports from confirmed discoveries differently across sources.
