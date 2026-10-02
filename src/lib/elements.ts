export const CATEGORIES = [
  "alkali",
  "alkaline",
  "transition",
  "post",
  "metalloid",
  "nonmetal",
  "halogen",
  "noble",
  "lanthanide",
  "actinide",
  "unknown",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Phase = "solid" | "liquid" | "gas" | "unknown";
export type Block = "s" | "p" | "d" | "f";

export type ElementData = {
  z: number;
  symbol: string;
  name: string;
  mass: string;
  category: Category;
  group: number | null;
  period: number;
  block: Block;
  config: string;
  phase: Phase;
  year: number | "ancient";
  shells: number[];
  blurb: string;
};

export const CATEGORY_META: Record<
  Category,
  { label: string; short: string; token: string }
> = {
  alkali: { label: "Alkali metal", short: "Alkali", token: "cat-alkali" },
  alkaline: { label: "Alkaline earth metal", short: "Alkaline", token: "cat-alkaline" },
  transition: { label: "Transition metal", short: "Transition", token: "cat-transition" },
  post: { label: "Post-transition metal", short: "Post-trans.", token: "cat-post" },
  metalloid: { label: "Metalloid", short: "Metalloid", token: "cat-metalloid" },
  nonmetal: { label: "Nonmetal", short: "Nonmetal", token: "cat-nonmetal" },
  halogen: { label: "Halogen", short: "Halogen", token: "cat-halogen" },
  noble: { label: "Noble gas", short: "Noble", token: "cat-noble" },
  lanthanide: { label: "Lanthanide", short: "Lanthanide", token: "cat-lanthanide" },
  actinide: { label: "Actinide", short: "Actinide", token: "cat-actinide" },
  unknown: { label: "Unclassified chemistry", short: "Unknown", token: "cat-unknown" },
};

/** Rounded reference values: CIAAW abridged weights (2024), IUPAC isotope
 * mass numbers (2022). See docs/CHEMISTRY_REVIEW.md for provenance and limits.
 * Blocks/categories are table conventions; configurations for Z >= 104 are
 * predictions and should not be presented as measured facts.
 */
export const ELEMENTS: ElementData[] = [
  { z: 1, symbol: "H", name: "Hydrogen", mass: "1.0080", category: "nonmetal", group: 1, period: 1, block: "s", config: "1s¹", phase: "gas", year: 1766, shells: [1], blurb: "The lightest element and the most abundant in the universe — the fuel of stars." },
  { z: 2, symbol: "He", name: "Helium", mass: "4.0026", category: "noble", group: 18, period: 1, block: "s", config: "1s²", phase: "gas", year: 1868, shells: [2], blurb: "An inert noble gas, discovered in the Sun’s spectrum before it was found on Earth." },
  { z: 3, symbol: "Li", name: "Lithium", mass: "6.94", category: "alkali", group: 1, period: 2, block: "s", config: "[He] 2s¹", phase: "solid", year: 1817, shells: [2, 1], blurb: "The lightest metal. Soft enough to cut, and the heart of modern rechargeable batteries." },
  { z: 4, symbol: "Be", name: "Beryllium", mass: "9.0122", category: "alkaline", group: 2, period: 2, block: "s", config: "[He] 2s²", phase: "solid", year: 1798, shells: [2, 2], blurb: "A stiff, toxic light metal used in aerospace alloys and X-ray windows." },
  { z: 5, symbol: "B", name: "Boron", mass: "10.81", category: "metalloid", group: 13, period: 2, block: "p", config: "[He] 2s² 2p¹", phase: "solid", year: 1808, shells: [2, 3], blurb: "A hard metalloid that forms borosilicate glass and the ultra-hard crystal boron nitride." },
  { z: 6, symbol: "C", name: "Carbon", mass: "12.011", category: "nonmetal", group: 14, period: 2, block: "p", config: "[He] 2s² 2p²", phase: "solid", year: "ancient", shells: [2, 4], blurb: "The backbone of life. Diamond, graphite, graphene — one element, many structures." },
  { z: 7, symbol: "N", name: "Nitrogen", mass: "14.007", category: "nonmetal", group: 15, period: 2, block: "p", config: "[He] 2s² 2p³", phase: "gas", year: 1772, shells: [2, 5], blurb: "Four-fifths of the air we breathe. Fixed into soil, it feeds every harvest." },
  { z: 8, symbol: "O", name: "Oxygen", mass: "15.999", category: "nonmetal", group: 16, period: 2, block: "p", config: "[He] 2s² 2p⁴", phase: "gas", year: 1774, shells: [2, 6], blurb: "The breath of animals and the rust of iron. The most abundant element in Earth’s crust by mass." },
  { z: 9, symbol: "F", name: "Fluorine", mass: "18.998", category: "halogen", group: 17, period: 2, block: "p", config: "[He] 2s² 2p⁵", phase: "gas", year: 1886, shells: [2, 7], blurb: "An extremely reactive nonmetal. It forms a pale yellow gas and is strongly electronegative. Fluorine-containing compounds appear in non-stick coatings and fluoride toothpaste." },
  { z: 10, symbol: "Ne", name: "Neon", mass: "20.180", category: "noble", group: 18, period: 2, block: "p", config: "[He] 2s² 2p⁶", phase: "gas", year: 1898, shells: [2, 8], blurb: "An inert gas that glows crimson-orange in discharge tubes — the original neon light." },
  { z: 11, symbol: "Na", name: "Sodium", mass: "22.990", category: "alkali", group: 1, period: 3, block: "s", config: "[Ne] 3s¹", phase: "solid", year: 1807, shells: [2, 8, 1], blurb: "A soft, silvery alkali metal. Combined with chlorine it is table salt; alone it burns on water." },
  { z: 12, symbol: "Mg", name: "Magnesium", mass: "24.305", category: "alkaline", group: 2, period: 3, block: "s", config: "[Ne] 3s²", phase: "solid", year: 1755, shells: [2, 8, 2], blurb: "A light structural metal that burns with a blinding white flame. Central to chlorophyll." },
  { z: 13, symbol: "Al", name: "Aluminium", mass: "26.982", category: "post", group: 13, period: 3, block: "p", config: "[Ne] 3s² 3p¹", phase: "solid", year: 1825, shells: [2, 8, 3], blurb: "The most abundant metal in Earth’s crust, light and corrosion-resistant once passivated." },
  { z: 14, symbol: "Si", name: "Silicon", mass: "28.085", category: "metalloid", group: 14, period: 3, block: "p", config: "[Ne] 3s² 3p²", phase: "solid", year: 1824, shells: [2, 8, 4], blurb: "The element of sand, glass, and every microchip. Second-most abundant in the crust." },
  { z: 15, symbol: "P", name: "Phosphorus", mass: "30.974", category: "nonmetal", group: 15, period: 3, block: "p", config: "[Ne] 3s² 3p³", phase: "solid", year: 1669, shells: [2, 8, 5], blurb: "The spark of DNA, ATP, and matches. White phosphorus glows in the dark and ignites in air." },
  { z: 16, symbol: "S", name: "Sulfur", mass: "32.06", category: "nonmetal", group: 16, period: 3, block: "p", config: "[Ne] 3s² 3p⁴", phase: "solid", year: "ancient", shells: [2, 8, 6], blurb: "Yellow brimstone of volcanoes and gunpowder. Essential in proteins as disulfide bridges." },
  { z: 17, symbol: "Cl", name: "Chlorine", mass: "35.45", category: "halogen", group: 17, period: 3, block: "p", config: "[Ne] 3s² 3p⁵", phase: "gas", year: 1774, shells: [2, 8, 7], blurb: "A green-yellow gas that disinfects water and, with sodium, makes salt." },
  { z: 18, symbol: "Ar", name: "Argon", mass: "39.95", category: "noble", group: 18, period: 3, block: "p", config: "[Ne] 3s² 3p⁶", phase: "gas", year: 1894, shells: [2, 8, 8], blurb: "Nearly 1% of air. Inert, it shields welds and fills incandescent bulbs." },
  { z: 19, symbol: "K", name: "Potassium", mass: "39.098", category: "alkali", group: 1, period: 4, block: "s", config: "[Ar] 4s¹", phase: "solid", year: 1807, shells: [2, 8, 8, 1], blurb: "A reactive alkali metal that nerves and plants cannot live without. Isolated by Davy." },
  { z: 20, symbol: "Ca", name: "Calcium", mass: "40.078", category: "alkaline", group: 2, period: 4, block: "s", config: "[Ar] 4s²", phase: "solid", year: 1808, shells: [2, 8, 8, 2], blurb: "Bones, limestone, and marble. The fifth-most abundant element in the crust." },
  { z: 21, symbol: "Sc", name: "Scandium", mass: "44.956", category: "transition", group: 3, period: 4, block: "d", config: "[Ar] 3d¹ 4s²", phase: "solid", year: 1879, shells: [2, 8, 9, 2], blurb: "A scarce transition metal used in high-strength aluminium alloys and stadium lights." },
  { z: 22, symbol: "Ti", name: "Titanium", mass: "47.867", category: "transition", group: 4, period: 4, block: "d", config: "[Ar] 3d² 4s²", phase: "solid", year: 1791, shells: [2, 8, 10, 2], blurb: "As strong as steel at half the weight, and biocompatible enough for joint implants." },
  { z: 23, symbol: "V", name: "Vanadium", mass: "50.942", category: "transition", group: 5, period: 4, block: "d", config: "[Ar] 3d³ 4s²", phase: "solid", year: 1801, shells: [2, 8, 11, 2], blurb: "A steel hardener named for the Norse goddess Vanadis. Also the ion in flow batteries." },
  { z: 24, symbol: "Cr", name: "Chromium", mass: "51.996", category: "transition", group: 6, period: 4, block: "d", config: "[Ar] 3d⁵ 4s¹", phase: "solid", year: 1797, shells: [2, 8, 13, 1], blurb: "The shine of chrome plate and the corrosion resistance of stainless steel." },
  { z: 25, symbol: "Mn", name: "Manganese", mass: "54.938", category: "transition", group: 7, period: 4, block: "d", config: "[Ar] 3d⁵ 4s²", phase: "solid", year: 1774, shells: [2, 8, 13, 2], blurb: "A workhorse of steelmaking and a cofactor in photosynthesis’s oxygen-evolving complex." },
  { z: 26, symbol: "Fe", name: "Iron", mass: "55.845", category: "transition", group: 8, period: 4, block: "d", config: "[Ar] 3d⁶ 4s²", phase: "solid", year: "ancient", shells: [2, 8, 14, 2], blurb: "The core of Earth, the red of blood, and the backbone of industry." },
  { z: 27, symbol: "Co", name: "Cobalt", mass: "58.933", category: "transition", group: 9, period: 4, block: "d", config: "[Ar] 3d⁷ 4s²", phase: "solid", year: 1735, shells: [2, 8, 15, 2], blurb: "Blue glass, high-strength magnets, and the cathode of many lithium-ion batteries." },
  { z: 28, symbol: "Ni", name: "Nickel", mass: "58.693", category: "transition", group: 10, period: 4, block: "d", config: "[Ar] 3d⁸ 4s²", phase: "solid", year: 1751, shells: [2, 8, 16, 2], blurb: "A corrosion-resistant metal that coins, stainless steel, and Earth’s inner core share." },
  { z: 29, symbol: "Cu", name: "Copper", mass: "63.546", category: "transition", group: 11, period: 4, block: "d", config: "[Ar] 3d¹⁰ 4s¹", phase: "solid", year: "ancient", shells: [2, 8, 18, 1], blurb: "The first metal of civilization and still the metal of wires — unmatched as a cheap conductor." },
  { z: 30, symbol: "Zn", name: "Zinc", mass: "65.38", category: "transition", group: 12, period: 4, block: "d", config: "[Ar] 3d¹⁰ 4s²", phase: "solid", year: 1746, shells: [2, 8, 18, 2], blurb: "Galvanizing steel, brass, and the catalytic heart of hundreds of enzymes." },
  { z: 31, symbol: "Ga", name: "Gallium", mass: "69.723", category: "post", group: 13, period: 4, block: "p", config: "[Ar] 3d¹⁰ 4s² 4p¹", phase: "solid", year: 1875, shells: [2, 8, 18, 3], blurb: "Melts at about 29.8 °C, just above room temperature. The other half of gallium arsenide semiconductors." },
  { z: 32, symbol: "Ge", name: "Germanium", mass: "72.630", category: "metalloid", group: 14, period: 4, block: "p", config: "[Ar] 3d¹⁰ 4s² 4p²", phase: "solid", year: 1886, shells: [2, 8, 18, 4], blurb: "Predicted by Mendeleev as eka-silicon. A semiconductor and infrared optic." },
  { z: 33, symbol: "As", name: "Arsenic", mass: "74.922", category: "metalloid", group: 15, period: 4, block: "p", config: "[Ar] 3d¹⁰ 4s² 4p³", phase: "solid", year: "ancient", shells: [2, 8, 18, 5], blurb: "A notorious poison that is also a dopant in semiconductors and a historical pigment." },
  { z: 34, symbol: "Se", name: "Selenium", mass: "78.971", category: "nonmetal", group: 16, period: 4, block: "p", config: "[Ar] 3d¹⁰ 4s² 4p⁴", phase: "solid", year: 1817, shells: [2, 8, 18, 6], blurb: "Photoconductive and essential in trace amounts. Used in glass decolorizing and CIGS solar cells." },
  { z: 35, symbol: "Br", name: "Bromine", mass: "79.904", category: "halogen", group: 17, period: 4, block: "p", config: "[Ar] 3d¹⁰ 4s² 4p⁵", phase: "liquid", year: 1826, shells: [2, 8, 18, 7], blurb: "A dark red-brown liquid at room temperature — one of only two elements liquid at STP." },
  { z: 36, symbol: "Kr", name: "Krypton", mass: "83.798", category: "noble", group: 18, period: 4, block: "p", config: "[Ar] 3d¹⁰ 4s² 4p⁶", phase: "gas", year: 1898, shells: [2, 8, 18, 8], blurb: "A rare noble gas once used to define the meter. Lights high-performance lamps." },
  { z: 37, symbol: "Rb", name: "Rubidium", mass: "85.468", category: "alkali", group: 1, period: 5, block: "s", config: "[Kr] 5s¹", phase: "solid", year: 1861, shells: [2, 8, 18, 8, 1], blurb: "A soft, highly reactive alkali metal used in atomic clocks and photoelectric cells." },
  { z: 38, symbol: "Sr", name: "Strontium", mass: "87.62", category: "alkaline", group: 2, period: 5, block: "s", config: "[Kr] 5s²", phase: "solid", year: 1790, shells: [2, 8, 18, 8, 2], blurb: "Burns crimson in fireworks. Its radioisotope ⁹⁰Sr is a fission-product hazard." },
  { z: 39, symbol: "Y", name: "Yttrium", mass: "88.906", category: "transition", group: 3, period: 5, block: "d", config: "[Kr] 4d¹ 5s²", phase: "solid", year: 1794, shells: [2, 8, 18, 9, 2], blurb: "Named for Ytterby, Sweden. Phosphors, lasers, and the ‘Y’ in YBCO superconductors." },
  { z: 40, symbol: "Zr", name: "Zirconium", mass: "91.222", category: "transition", group: 4, period: 5, block: "d", config: "[Kr] 4d² 5s²", phase: "solid", year: 1789, shells: [2, 8, 18, 10, 2], blurb: "Clads nuclear fuel: nearly transparent to neutrons, fiercely corrosion-resistant." },
  { z: 41, symbol: "Nb", name: "Niobium", mass: "92.906", category: "transition", group: 5, period: 5, block: "d", config: "[Kr] 4d⁴ 5s¹", phase: "solid", year: 1801, shells: [2, 8, 18, 12, 1], blurb: "A superconducting metal used in MRI magnets and high-grade steel." },
  { z: 42, symbol: "Mo", name: "Molybdenum", mass: "95.95", category: "transition", group: 6, period: 5, block: "d", config: "[Kr] 4d⁵ 5s¹", phase: "solid", year: 1781, shells: [2, 8, 18, 13, 1], blurb: "Raises the melting point of steel. A cofactor in nitrogenase, the enzyme that fixes nitrogen." },
  { z: 43, symbol: "Tc", name: "Technetium", mass: "[97]", category: "transition", group: 7, period: 5, block: "d", config: "[Kr] 4d⁵ 5s²", phase: "solid", year: 1937, shells: [2, 8, 18, 13, 2], blurb: "The first element discovered by synthesis. No stable isotopes; ⁹⁹ᵐTc images the body." },
  { z: 44, symbol: "Ru", name: "Ruthenium", mass: "101.07", category: "transition", group: 8, period: 5, block: "d", config: "[Kr] 4d⁷ 5s¹", phase: "solid", year: 1844, shells: [2, 8, 18, 15, 1], blurb: "A rare platinum-group metal that hardens electrical contacts and catalyzes many reactions." },
  { z: 45, symbol: "Rh", name: "Rhodium", mass: "102.91", category: "transition", group: 9, period: 5, block: "d", config: "[Kr] 4d⁸ 5s¹", phase: "solid", year: 1803, shells: [2, 8, 18, 16, 1], blurb: "A precious metal used in catalytic converters to help reduce nitrogen oxides in exhaust." },
  { z: 46, symbol: "Pd", name: "Palladium", mass: "106.42", category: "transition", group: 10, period: 5, block: "d", config: "[Kr] 4d¹⁰", phase: "solid", year: 1803, shells: [2, 8, 18, 18], blurb: "Soaks up hydrogen like a sponge. Catalyzes countless coupling reactions in chemistry." },
  { z: 47, symbol: "Ag", name: "Silver", mass: "107.87", category: "transition", group: 11, period: 5, block: "d", config: "[Kr] 4d¹⁰ 5s¹", phase: "solid", year: "ancient", shells: [2, 8, 18, 18, 1], blurb: "The best electrical and thermal conductor among the elements. Coinage, photography, jewelry." },
  { z: 48, symbol: "Cd", name: "Cadmium", mass: "112.41", category: "transition", group: 12, period: 5, block: "d", config: "[Kr] 4d¹⁰ 5s²", phase: "solid", year: 1817, shells: [2, 8, 18, 18, 2], blurb: "A toxic metal once used in pigments and NiCd batteries, now tightly regulated." },
  { z: 49, symbol: "In", name: "Indium", mass: "114.82", category: "post", group: 13, period: 5, block: "p", config: "[Kr] 4d¹⁰ 5s² 5p¹", phase: "solid", year: 1863, shells: [2, 8, 18, 18, 3], blurb: "Soft enough to squeal when bent. Transparent indium tin oxide coats almost every screen." },
  { z: 50, symbol: "Sn", name: "Tin", mass: "118.71", category: "post", group: 14, period: 5, block: "p", config: "[Kr] 4d¹⁰ 5s² 5p²", phase: "solid", year: "ancient", shells: [2, 8, 18, 18, 4], blurb: "Bronze’s other half. Still solders circuits and lines food cans." },
  { z: 51, symbol: "Sb", name: "Antimony", mass: "121.76", category: "metalloid", group: 15, period: 5, block: "p", config: "[Kr] 4d¹⁰ 5s² 5p³", phase: "solid", year: "ancient", shells: [2, 8, 18, 18, 5], blurb: "A brittle metalloid that hardens lead and, as a trioxide, retards flame." },
  { z: 52, symbol: "Te", name: "Tellurium", mass: "127.60", category: "metalloid", group: 16, period: 5, block: "p", config: "[Kr] 4d¹⁰ 5s² 5p⁴", phase: "solid", year: 1782, shells: [2, 8, 18, 18, 6], blurb: "A scarce metalloid used in cadmium telluride solar panels and free-machining steel." },
  { z: 53, symbol: "I", name: "Iodine", mass: "126.90", category: "halogen", group: 17, period: 5, block: "p", config: "[Kr] 4d¹⁰ 5s² 5p⁵", phase: "solid", year: 1811, shells: [2, 8, 18, 18, 7], blurb: "Violet vapor, dark crystals. The thyroid’s required element and a classic disinfectant." },
  { z: 54, symbol: "Xe", name: "Xenon", mass: "131.29", category: "noble", group: 18, period: 5, block: "p", config: "[Kr] 4d¹⁰ 5s² 5p⁶", phase: "gas", year: 1898, shells: [2, 8, 18, 18, 8], blurb: "A heavy noble gas that nevertheless forms compounds. Lights strobes and ion thrusters." },
  { z: 55, symbol: "Cs", name: "Caesium", mass: "132.91", category: "alkali", group: 1, period: 6, block: "s", config: "[Xe] 6s¹", phase: "solid", year: 1860, shells: [2, 8, 18, 18, 8, 1], blurb: "The most electropositive stable element. Defines the second in atomic clocks." },
  { z: 56, symbol: "Ba", name: "Barium", mass: "137.33", category: "alkaline", group: 2, period: 6, block: "s", config: "[Xe] 6s²", phase: "solid", year: 1808, shells: [2, 8, 18, 18, 8, 2], blurb: "Green fireworks and the opaque ‘barium meal’ of GI X-rays. Highly reactive as a metal." },
  { z: 57, symbol: "La", name: "Lanthanum", mass: "138.91", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 5d¹ 6s²", phase: "solid", year: 1839, shells: [2, 8, 18, 18, 9, 2], blurb: "The first of the rare earths. Camera glass, nickel-metal hydride batteries, and lighter flints." },
  { z: 58, symbol: "Ce", name: "Cerium", mass: "140.12", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹ 5d¹ 6s²", phase: "solid", year: 1803, shells: [2, 8, 18, 19, 9, 2], blurb: "The most abundant rare earth. Cerium oxide polishes glass and catalyzes self-cleaning ovens." },
  { z: 59, symbol: "Pr", name: "Praseodymium", mass: "140.91", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f³ 6s²", phase: "solid", year: 1885, shells: [2, 8, 18, 21, 8, 2], blurb: "A greenish rare earth that tints glass yellow-green and strengthens neodymium magnets." },
  { z: 60, symbol: "Nd", name: "Neodymium", mass: "144.24", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f⁴ 6s²", phase: "solid", year: 1885, shells: [2, 8, 18, 22, 8, 2], blurb: "The metal of the world’s strongest permanent magnets — in earbuds, EVs, and wind turbines." },
  { z: 61, symbol: "Pm", name: "Promethium", mass: "[145]", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f⁵ 6s²", phase: "solid", year: 1945, shells: [2, 8, 18, 23, 8, 2], blurb: "A radioactive rare earth with no stable isotopes, first isolated from reactor fission products." },
  { z: 62, symbol: "Sm", name: "Samarium", mass: "150.36", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f⁶ 6s²", phase: "solid", year: 1879, shells: [2, 8, 18, 24, 8, 2], blurb: "SmCo magnets hold their field at high temperature. Also a neutron absorber in control rods." },
  { z: 63, symbol: "Eu", name: "Europium", mass: "151.96", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f⁷ 6s²", phase: "solid", year: 1901, shells: [2, 8, 18, 25, 8, 2], blurb: "The red phosphor in old CRT televisions and a security tag in euro banknotes." },
  { z: 64, symbol: "Gd", name: "Gadolinium", mass: "157.25", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f⁷ 5d¹ 6s²", phase: "solid", year: 1880, shells: [2, 8, 18, 25, 9, 2], blurb: "The MRI contrast agent’s metal, with the highest thermal-neutron capture of any element." },
  { z: 65, symbol: "Tb", name: "Terbium", mass: "158.93", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f⁹ 6s²", phase: "solid", year: 1843, shells: [2, 8, 18, 27, 8, 2], blurb: "Green phosphors and the magnetostrictive alloy Terfenol-D. Another Ytterby namesake." },
  { z: 66, symbol: "Dy", name: "Dysprosium", mass: "162.50", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹⁰ 6s²", phase: "solid", year: 1886, shells: [2, 8, 18, 28, 8, 2], blurb: "Added to neodymium magnets so they survive the heat of EV motors and turbines." },
  { z: 67, symbol: "Ho", name: "Holmium", mass: "164.93", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹¹ 6s²", phase: "solid", year: 1878, shells: [2, 8, 18, 29, 8, 2], blurb: "The strongest magnetic moment of any element. Used to concentrate flux in pole pieces." },
  { z: 68, symbol: "Er", name: "Erbium", mass: "167.26", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹² 6s²", phase: "solid", year: 1843, shells: [2, 8, 18, 30, 8, 2], blurb: "The pink dopant that amplifies light in fiber-optic networks — every long-haul cable’s helper." },
  { z: 69, symbol: "Tm", name: "Thulium", mass: "168.93", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹³ 6s²", phase: "solid", year: 1879, shells: [2, 8, 18, 31, 8, 2], blurb: "The rarest stable rare earth. Portable X-ray sources use its radioisotope ¹⁷⁰Tm." },
  { z: 70, symbol: "Yb", name: "Ytterbium", mass: "173.05", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹⁴ 6s²", phase: "solid", year: 1878, shells: [2, 8, 18, 32, 8, 2], blurb: "A relatively soft rare earth used in stainless steel and in optical-clock research." },
  { z: 71, symbol: "Lu", name: "Lutetium", mass: "174.97", category: "lanthanide", group: null, period: 6, block: "f", config: "[Xe] 4f¹⁴ 5d¹ 6s²", phase: "solid", year: 1907, shells: [2, 8, 18, 32, 9, 2], blurb: "The last lanthanide, densest of the rare earths. Lu-177 is a targeted cancer radiopharmaceutical." },
  { z: 72, symbol: "Hf", name: "Hafnium", mass: "178.49", category: "transition", group: 4, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d² 6s²", phase: "solid", year: 1923, shells: [2, 8, 18, 32, 10, 2], blurb: "Chemically almost identical to zirconium, but a strong neutron absorber — nuclear control rods." },
  { z: 73, symbol: "Ta", name: "Tantalum", mass: "180.95", category: "transition", group: 5, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d³ 6s²", phase: "solid", year: 1802, shells: [2, 8, 18, 32, 11, 2], blurb: "Inert enough for surgical implants; its oxide dielectric is why phones have tiny capacitors." },
  { z: 74, symbol: "W", name: "Tungsten", mass: "183.84", category: "transition", group: 6, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d⁴ 6s²", phase: "solid", year: 1783, shells: [2, 8, 18, 32, 12, 2], blurb: "The highest melting point of any metal (3422 °C). Filaments, armor, and kinetic penetrators." },
  { z: 75, symbol: "Re", name: "Rhenium", mass: "186.21", category: "transition", group: 7, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d⁵ 6s²", phase: "solid", year: 1925, shells: [2, 8, 18, 32, 13, 2], blurb: "One of the last stable elements found. Jet-engine superalloys and reforming catalysts." },
  { z: 76, symbol: "Os", name: "Osmium", mass: "190.23", category: "transition", group: 8, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d⁶ 6s²", phase: "solid", year: 1803, shells: [2, 8, 18, 32, 14, 2], blurb: "The densest naturally occurring element. Hard, brittle, and named for the smell of its tetroxide." },
  { z: 77, symbol: "Ir", name: "Iridium", mass: "192.22", category: "transition", group: 9, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d⁷ 6s²", phase: "solid", year: 1803, shells: [2, 8, 18, 32, 15, 2], blurb: "Among the rarest stable metals. The K–Pg iridium layer is the fingerprint of the dinosaur-killing impact." },
  { z: 78, symbol: "Pt", name: "Platinum", mass: "195.08", category: "transition", group: 10, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d⁹ 6s¹", phase: "solid", year: 1735, shells: [2, 8, 18, 32, 17, 1], blurb: "Noble, dense, and catalytic. Catalytic converters, crucibles, and the kilogram’s old guardian." },
  { z: 79, symbol: "Au", name: "Gold", mass: "196.97", category: "transition", group: 11, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s¹", phase: "solid", year: "ancient", shells: [2, 8, 18, 32, 18, 1], blurb: "Chemically almost immortal. Money, jewelry, and the bonding wire inside chips." },
  { z: 80, symbol: "Hg", name: "Mercury", mass: "200.59", category: "transition", group: 12, period: 6, block: "d", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s²", phase: "liquid", year: "ancient", shells: [2, 8, 18, 32, 18, 2], blurb: "The only metal liquid at room temperature. Dense, toxic, and once the soul of every thermometer." },
  { z: 81, symbol: "Tl", name: "Thallium", mass: "204.38", category: "post", group: 13, period: 6, block: "p", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹", phase: "solid", year: 1861, shells: [2, 8, 18, 32, 18, 3], blurb: "A toxic soft metal whose green spectral line gave it its name (thallos, green shoot)." },
  { z: 82, symbol: "Pb", name: "Lead", mass: "207.2", category: "post", group: 14, period: 6, block: "p", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²", phase: "solid", year: "ancient", shells: [2, 8, 18, 32, 18, 4], blurb: "Soft, dense, and the end of many decay chains. Pipes, solder, and radiation shielding." },
  { z: 83, symbol: "Bi", name: "Bismuth", mass: "208.98", category: "post", group: 15, period: 6, block: "p", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³", phase: "solid", year: 1753, shells: [2, 8, 18, 32, 18, 5], blurb: "A rainbow-iridescent crystal and the heaviest element with a (practically) stable isotope." },
  { z: 84, symbol: "Po", name: "Polonium", mass: "[209]", category: "post", group: 16, period: 6, block: "p", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴", phase: "solid", year: 1898, shells: [2, 8, 18, 32, 18, 6], blurb: "Discovered by Marie Curie and named for Poland. Intensely radioactive; used in antistatic brushes." },
  { z: 85, symbol: "At", name: "Astatine", mass: "[210]", category: "halogen", group: 17, period: 6, block: "p", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵", phase: "solid", year: 1940, shells: [2, 8, 18, 32, 18, 7], blurb: "The rarest naturally occurring element. Every astatine atom on Earth will decay within hours." },
  { z: 86, symbol: "Rn", name: "Radon", mass: "[222]", category: "noble", group: 18, period: 6, block: "p", config: "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶", phase: "gas", year: 1900, shells: [2, 8, 18, 32, 18, 8], blurb: "A dense radioactive noble gas that seeps from rock. The leading source of public radiation dose." },
  { z: 87, symbol: "Fr", name: "Francium", mass: "[223]", category: "alkali", group: 1, period: 7, block: "s", config: "[Rn] 7s¹", phase: "solid", year: 1939, shells: [2, 8, 18, 32, 18, 8, 1], blurb: "The most unstable of the first 103 elements. Never more than a few tens of grams exist on Earth." },
  { z: 88, symbol: "Ra", name: "Radium", mass: "[226]", category: "alkaline", group: 2, period: 7, block: "s", config: "[Rn] 7s²", phase: "solid", year: 1898, shells: [2, 8, 18, 32, 18, 8, 2], blurb: "Glowed on watch dials until its danger was understood. Isolated by the Curies from pitchblende." },
  { z: 89, symbol: "Ac", name: "Actinium", mass: "[227]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 6d¹ 7s²", phase: "solid", year: 1899, shells: [2, 8, 18, 32, 18, 9, 2], blurb: "Gives the actinides their name. A powerful alpha emitter of interest in targeted radiotherapy." },
  { z: 90, symbol: "Th", name: "Thorium", mass: "232.04", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 6d² 7s²", phase: "solid", year: 1829, shells: [2, 8, 18, 32, 18, 10, 2], blurb: "A fertile nuclear fuel, more abundant than uranium. Once used in gas-mantle lamps." },
  { z: 91, symbol: "Pa", name: "Protactinium", mass: "231.04", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f² 6d¹ 7s²", phase: "solid", year: 1913, shells: [2, 8, 18, 32, 20, 9, 2], blurb: "A scarce, highly toxic actinide that sits between thorium and uranium in decay chains." },
  { z: 92, symbol: "U", name: "Uranium", mass: "238.03", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f³ 6d¹ 7s²", phase: "solid", year: 1789, shells: [2, 8, 18, 32, 21, 9, 2], blurb: "The heaviest element found in quantity in nature. Fuel, weapons, and the clock of geology." },
  { z: 93, symbol: "Np", name: "Neptunium", mass: "[237]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f⁴ 6d¹ 7s²", phase: "solid", year: 1940, shells: [2, 8, 18, 32, 22, 9, 2], blurb: "The first transuranic element, found in a cyclotron — named for the planet beyond Uranus." },
  { z: 94, symbol: "Pu", name: "Plutonium", mass: "[244]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f⁶ 7s²", phase: "solid", year: 1940, shells: [2, 8, 18, 32, 24, 8, 2], blurb: "Fissile, warm to the touch from its own decay. Powers deep-space probes as ²³⁸Pu oxide." },
  { z: 95, symbol: "Am", name: "Americium", mass: "[243]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f⁷ 7s²", phase: "solid", year: 1944, shells: [2, 8, 18, 32, 25, 8, 2], blurb: "The alpha source inside most household smoke detectors (²⁴¹Am)." },
  { z: 96, symbol: "Cm", name: "Curium", mass: "[247]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f⁷ 6d¹ 7s²", phase: "solid", year: 1944, shells: [2, 8, 18, 32, 25, 9, 2], blurb: "Named for the Curies. A heat source and a starting point for synthesizing heavier elements." },
  { z: 97, symbol: "Bk", name: "Berkelium", mass: "[247]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f⁹ 7s²", phase: "solid", year: 1949, shells: [2, 8, 18, 32, 27, 8, 2], blurb: "Produced microgram at a time in high-flux reactors. Target material for superheavy syntheses." },
  { z: 98, symbol: "Cf", name: "Californium", mass: "[251]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f¹⁰ 7s²", phase: "solid", year: 1950, shells: [2, 8, 18, 32, 28, 8, 2], blurb: "A neutron emitter used to start reactors and to prospect for gold and oil in boreholes." },
  { z: 99, symbol: "Es", name: "Einsteinium", mass: "[252]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f¹¹ 7s²", phase: "solid", year: 1952, shells: [2, 8, 18, 32, 29, 8, 2], blurb: "First found in the debris of the Ivy Mike hydrogen bomb. Soft, silvery, and fiercely radioactive." },
  { z: 100, symbol: "Fm", name: "Fermium", mass: "[257]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f¹² 7s²", phase: "solid", year: 1952, shells: [2, 8, 18, 32, 30, 8, 2], blurb: "Also born in Ivy Mike fallout. Too scarce for chemistry beyond a handful of atoms at a time." },
  { z: 101, symbol: "Md", name: "Mendelevium", mass: "[258]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f¹³ 7s²", phase: "solid", year: 1955, shells: [2, 8, 18, 32, 31, 8, 2], blurb: "Named for Mendeleev. First identified one atom at a time by ion-exchange chemistry." },
  { z: 102, symbol: "No", name: "Nobelium", mass: "[259]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f¹⁴ 7s²", phase: "solid", year: 1966, shells: [2, 8, 18, 32, 32, 8, 2], blurb: "A short-lived actinide whose most stable isotope lasts about an hour. Named for Alfred Nobel." },
  { z: 103, symbol: "Lr", name: "Lawrencium", mass: "[266]", category: "actinide", group: null, period: 7, block: "f", config: "[Rn] 5f¹⁴ 7s² 7p¹", phase: "solid", year: 1961, shells: [2, 8, 18, 32, 32, 8, 3], blurb: "The last actinide, named for Ernest Lawrence. Produced an atom at a time in heavy-ion collisions." },
  { z: 104, symbol: "Rf", name: "Rutherfordium", mass: "[267]", category: "transition", group: 4, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d² 7s²", phase: "solid", year: 1969, shells: [2, 8, 18, 32, 32, 10, 2], blurb: "The first transactinide. A heavier cousin of hafnium, known from a few dozen atoms." },
  { z: 105, symbol: "Db", name: "Dubnium", mass: "[268]", category: "transition", group: 5, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d³ 7s²", phase: "solid", year: 1970, shells: [2, 8, 18, 32, 32, 11, 2], blurb: "Named for Dubna, Russia. A transactinide whose chemistry resembles tantalum." },
  { z: 106, symbol: "Sg", name: "Seaborgium", mass: "[269]", category: "transition", group: 6, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d⁴ 7s²", phase: "solid", year: 1974, shells: [2, 8, 18, 32, 32, 12, 2], blurb: "Named for Glenn Seaborg while he was still alive — a first for the table." },
  { z: 107, symbol: "Bh", name: "Bohrium", mass: "[270]", category: "transition", group: 7, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d⁵ 7s²", phase: "solid", year: 1981, shells: [2, 8, 18, 32, 32, 13, 2], blurb: "Named for Niels Bohr. A rhenium analogue produced in cold-fusion reactions at GSI." },
  { z: 108, symbol: "Hs", name: "Hassium", mass: "[269]", category: "transition", group: 8, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d⁶ 7s²", phase: "solid", year: 1984, shells: [2, 8, 18, 32, 32, 14, 2], blurb: "Named for the German state of Hesse. Forms a volatile tetroxide, like osmium." },
  { z: 109, symbol: "Mt", name: "Meitnerium", mass: "[277]", category: "unknown", group: 9, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d⁷ 7s²", phase: "unknown", year: 1982, shells: [2, 8, 18, 32, 32, 15, 2], blurb: "Named for Lise Meitner, co-discoverer of fission. Chemistry still largely uncharted." },
  { z: 110, symbol: "Ds", name: "Darmstadtium", mass: "[281]", category: "unknown", group: 10, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d⁸ 7s²", phase: "unknown", year: 1994, shells: [2, 8, 18, 32, 32, 16, 2], blurb: "Named for Darmstadt, home of GSI, where it was synthesized one nucleus at a time." },
  { z: 111, symbol: "Rg", name: "Roentgenium", mass: "[282]", category: "unknown", group: 11, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d⁹ 7s²", phase: "unknown", year: 1994, shells: [2, 8, 18, 32, 32, 17, 2], blurb: "Named for Wilhelm Röntgen. A gold analogue whose most stable isotope lasts a few minutes." },
  { z: 112, symbol: "Cn", name: "Copernicium", mass: "[285]", category: "transition", group: 12, period: 7, block: "d", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s²", phase: "unknown", year: 1996, shells: [2, 8, 18, 32, 32, 18, 2], blurb: "Named for Copernicus. Predicted to be a volatile metal, perhaps even gaseous at room temperature." },
  { z: 113, symbol: "Nh", name: "Nihonium", mass: "[286]", category: "unknown", group: 13, period: 7, block: "p", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹", phase: "unknown", year: 2004, shells: [2, 8, 18, 32, 32, 18, 3], blurb: "Named for Japan (Nihon). The first element discovered in Asia, at RIKEN." },
  { z: 114, symbol: "Fl", name: "Flerovium", mass: "[290]", category: "unknown", group: 14, period: 7, block: "p", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²", phase: "unknown", year: 1998, shells: [2, 8, 18, 32, 32, 18, 4], blurb: "Named for Flerov’s lab in Dubna. Near the ‘island of stability’; still lives less than a second." },
  { z: 115, symbol: "Mc", name: "Moscovium", mass: "[290]", category: "unknown", group: 15, period: 7, block: "p", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³", phase: "unknown", year: 2003, shells: [2, 8, 18, 32, 32, 18, 5], blurb: "Named for the Moscow region. A superheavy produced in ⁴⁸Ca bombardments of americium." },
  { z: 116, symbol: "Lv", name: "Livermorium", mass: "[293]", category: "unknown", group: 16, period: 7, block: "p", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴", phase: "unknown", year: 2000, shells: [2, 8, 18, 32, 32, 18, 6], blurb: "Named for Lawrence Livermore. A fleeting superheavy, half-life measured in milliseconds." },
  { z: 117, symbol: "Ts", name: "Tennessine", mass: "[294]", category: "unknown", group: 17, period: 7, block: "p", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵", phase: "unknown", year: 2010, shells: [2, 8, 18, 32, 32, 18, 7], blurb: "Named for Tennessee. A halogen in group only; relativistic effects likely mute its chemistry." },
  { z: 118, symbol: "Og", name: "Oganesson", mass: "[294]", category: "unknown", group: 18, period: 7, block: "p", config: "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶", phase: "unknown", year: 2006, shells: [2, 8, 18, 32, 32, 18, 8], blurb: "The heaviest confirmed element, named for Yuri Oganessian. A group-18 element whose bulk properties remain unmeasured; theory predicts it may be solid." },
];

export const ELEMENT_BY_Z: Record<number, ElementData> = Object.fromEntries(
  ELEMENTS.map((el) => [el.z, el]),
);

export function matchesQuery(el: ElementData, query: string): boolean {
  const q = query.trim().toLowerCase();
  const aliases: Record<string, string> = { aluminum: "aluminium", cesium: "caesium", sulphur: "sulfur" };
  if (aliases[q] === el.name.toLowerCase()) return true;
  if (!q) return true;
  if (el.symbol.toLowerCase() === q) return true;
  if (String(el.z) === q) return true;
  if (el.name.toLowerCase().startsWith(q)) return true;
  if (el.symbol.toLowerCase().startsWith(q)) return true;
  return el.name.toLowerCase().includes(q) || el.symbol.toLowerCase().includes(q);
}

export type GridPos = { col: number; row: number };

/** Textbook 18-column layout: f-block as two rows beneath a spacer. */
export function gridPosition(el: ElementData): GridPos {
  if (el.z >= 57 && el.z <= 71) return { col: el.z - 54, row: 9 };
  if (el.z >= 89 && el.z <= 103) return { col: el.z - 86, row: 10 };
  return { col: el.group as number, row: el.period };
}

export const TABLE_COLS = 18;
export const TABLE_ROWS = 10;

