import { ELEMENTS, ELEMENT_BY_Z, gridPosition, type ElementData } from "./elements.ts";

export type Lesson = {
  id: string;
  title: string;
  takeaway: string;
  explanation: string;
  caveat: string;
  examples: number[];
  highlight: number[];
  question: string;
  options: string[];
  answer: number;
  feedback: string;
};

export const LESSONS: Lesson[] = [
  {
    id: "read",
    title: "Read an element",
    takeaway: "The proton count is the element’s identity.",
    explanation:
      "The atomic number, Z, counts protons in the nucleus. Carbon has 6 protons. A neutral carbon atom also has 6 electrons; gaining or losing electrons makes an ion, while changing the proton count makes a different element.",
    caveat:
      "Atomic weight is an average relative mass, not a count of protons and neutrons in a single atom.",
    examples: [6, 7, 8],
    highlight: [6, 7, 8],
    question: "A neutral oxygen atom has atomic number 8. How many electrons does it have?",
    options: ["6 electrons", "8 electrons", "16 electrons"],
    answer: 1,
    feedback:
      "A neutral atom has equal numbers of positive protons and negative electrons: oxygen has 8 of each. Its atomic weight, about 16, does not determine its electron count.",
  },
  {
    id: "families",
    title: "Find a family",
    takeaway: "Columns reveal recurring chemical behaviour.",
    explanation:
      "A vertical column is a group. Lithium, sodium, and potassium belong to group 1 and have one electron in their outermost shell as neutral atoms. They commonly lose that electron to form ions with charge +1. This shared pattern helps explain similar chemistry.",
    caveat:
      "Hydrogen sits in group 1 but is a nonmetal, not an alkali metal. For transition metals, outer-shell counts alone do not predict every charge.",
    examples: [3, 11, 19],
    highlight: ELEMENTS.filter((e) => e.category === "alkali").map((e) => e.z),
    question: "Which element is in the same alkali-metal family as sodium?",
    options: ["Magnesium", "Potassium", "Chlorine"],
    answer: 1,
    feedback:
      "Potassium is directly below sodium in group 1. Magnesium is in group 2 and chlorine is in group 17. Hydrogen is the important group-1 exception.",
  },
  {
    id: "periods",
    title: "Follow a period",
    takeaway: "A row tracks a repeating sequence of electron arrangements.",
    explanation:
      "A horizontal row is a period. Across period 3, sodium through argon, the proton count increases one step at a time and electrons fill the third shell. Atomic size generally decreases as the nucleus attracts the electrons more strongly; the energy needed to remove an electron generally rises.",
    caveat:
      "These are general trends, not exact rules for every neighbouring pair. Palladium, for example, is in period 5 despite having no electrons in its fifth shell in its ground state. The detached rows belong to periods 6 and 7.",
    examples: [11, 14, 18],
    highlight: ELEMENTS.filter((e) => e.period === 3).map((e) => e.z),
    question: "Sodium and chlorine are both in period 3. What does that mean?",
    options: [
      "They share a horizontal row",
      "They have the same proton count",
      "They have identical chemical behaviour",
    ],
    answer: 0,
    feedback:
      "They share a row. Sodium has 11 protons and chlorine has 17, and they behave very differently. A period organises a sequence; it does not make its members chemically identical.",
  },
  {
    id: "isotopes",
    title: "Separate mass from identity",
    takeaway: "Isotopes change the neutron count, not the element.",
    explanation:
      "Isotopes are atoms of the same element with different numbers of neutrons. Carbon-12 and carbon-14 both have 6 protons. Their mass number, A, is protons plus neutrons: carbon-14 has 14 − 6 = 8 neutrons. Carbon’s atomic weight averages the relative masses of its naturally occurring isotopes.",
    caveat:
      "A single integer in square brackets, such as [97] for technetium, is an isotope mass number, not a standard atomic weight. Do not round an average atomic weight to infer an atom’s neutron count.",
    examples: [6, 43, 92],
    highlight: [6, 43, 92],
    question: "Carbon-14 has 6 protons. How many neutrons does it have?",
    options: ["6 neutrons", "8 neutrons", "14 neutrons"],
    answer: 1,
    feedback:
      "Mass number = protons + neutrons. Therefore neutrons = 14 − 6 = 8. Carbon-12 has 6 neutrons, but it is still carbon because it also has 6 protons.",
  },
];

export function massLabel(element: ElementData): string {
  return element.mass.startsWith("[") ? "Isotope mass number" : "Atomic weight (relative)";
}

export function outerShell(element: ElementData): number {
  return element.shells[element.shells.length - 1];
}

export function phaseLabel(element: ElementData): string {
  if (element.phase === "unknown") return "Unknown";
  const label = element.phase[0].toUpperCase() + element.phase.slice(1);
  return element.z >= 100 ? `${label} (predicted)` : label;
}

/** Conventional nearest occupied tile in the requested direction; skip gaps. */
export function neighbour(z: number, key: string): number {
  const current = ELEMENT_BY_Z[z];
  if (!current) return 1;
  const pos = gridPosition(current);
  const row = ELEMENTS.filter((e) => gridPosition(e).row === pos.row);
  if (key === "Home") return row[0].z;
  if (key === "End") return row[row.length - 1].z;
  if (key === "ArrowLeft" || key === "ArrowRight") {
    const direction = key === "ArrowRight" ? 1 : -1;
    const candidates = row.filter((e) => (gridPosition(e).col - pos.col) * direction > 0);
    candidates.sort(
      (a, b) => Math.abs(gridPosition(a).col - pos.col) - Math.abs(gridPosition(b).col - pos.col),
    );
    return candidates[0]?.z ?? z;
  }
  if (key === "ArrowUp" || key === "ArrowDown") {
    const direction = key === "ArrowDown" ? 1 : -1;
    const candidates = ELEMENTS.filter((e) => (gridPosition(e).row - pos.row) * direction > 0);
    candidates.sort((a, b) => {
      const ap = gridPosition(a),
        bp = gridPosition(b);
      return (
        Math.abs(ap.row - pos.row) - Math.abs(bp.row - pos.row) ||
        Math.abs(ap.col - pos.col) - Math.abs(bp.col - pos.col)
      );
    });
    return candidates[0]?.z ?? z;
  }
  return z;
}
