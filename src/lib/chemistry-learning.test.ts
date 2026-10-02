import { test } from "node:test";
import assert from "node:assert/strict";
import { ELEMENTS, ELEMENT_BY_Z, gridPosition, matchesQuery } from "./elements.ts";
import { LESSONS, massLabel, neighbour, phaseLabel } from "./chemistry-learning.ts";

const superscripts: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
};
const cores: Record<string, number[]> = {
  He: [2],
  Ne: [2, 8],
  Ar: [2, 8, 8],
  Kr: [2, 8, 18, 8],
  Xe: [2, 8, 18, 18, 8],
  Rn: [2, 8, 18, 32, 18, 8],
};

test("all 118 atoms have unique identities, occupied tiles, and consistent electron arrangements", () => {
  assert.equal(ELEMENTS.length, 118);
  assert.equal(new Set(ELEMENTS.map((e) => e.symbol)).size, 118);
  const positions = new Set<string>();
  for (const [i, e] of ELEMENTS.entries()) {
    assert.equal(e.z, i + 1);
    assert.equal(
      e.shells.reduce((a, b) => a + b, 0),
      e.z,
      e.name,
    );
    e.shells.forEach((count, shell) =>
      assert.ok(count > 0 && count <= 2 * (shell + 1) ** 2, e.name),
    );
    const shellCounts = Array(7).fill(0) as number[];
    const core = e.config.match(/^\[(\w+)\]/)?.[1];
    if (core)
      cores[core].forEach((n, shell) => {
        shellCounts[shell] = n;
      });
    for (const token of e.config.matchAll(/([1-7])([spdf])([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)) {
      const count = Number([...token[3]].map((n) => superscripts[n]).join(""));
      const capacities: Record<string, number> = { s: 2, p: 6, d: 10, f: 14 };
      assert.ok(count <= capacities[token[2]], e.name);
      shellCounts[Number(token[1]) - 1] += count;
    }
    while (shellCounts.at(-1) === 0) shellCounts.pop();
    assert.deepEqual(shellCounts, e.shells, `${e.name} configuration vs shell diagram`);
    const pos = gridPosition(e);
    assert.ok(pos.col >= 1 && pos.col <= 18 && pos.row >= 1 && pos.row <= 10);
    const location = `${pos.col},${pos.row}`;
    assert.ok(!positions.has(location), e.name);
    positions.add(location);
    assert.match(e.mass, /^(\d+\.\d+|\[\d+\])$/);
  }
});

test("reviewed reference corrections and isotope labels remain distinct", () => {
  assert.equal(ELEMENT_BY_Z[18].mass, "39.95");
  assert.equal(ELEMENT_BY_Z[40].mass, "91.222");
  assert.equal(ELEMENT_BY_Z[43].mass, "[97]");
  assert.equal(ELEMENT_BY_Z[108].mass, "[269]");
  assert.equal(ELEMENT_BY_Z[109].mass, "[277]");
  assert.equal(ELEMENT_BY_Z[114].mass, "[290]");
  assert.equal(massLabel(ELEMENT_BY_Z[6]), "Atomic weight (relative)");
  assert.equal(massLabel(ELEMENT_BY_Z[43]), "Isotope mass number");
  assert.match(ELEMENT_BY_Z[8].blurb, /most abundant element in Earth’s crust/);
  assert.equal(phaseLabel(ELEMENT_BY_Z[104]), "Solid (predicted)");
  assert.equal(phaseLabel(ELEMENT_BY_Z[118]), "Unknown");
  assert.deepEqual(ELEMENT_BY_Z[103].shells, [2, 8, 18, 32, 32, 8, 3]);
});

test("search supports trimming, symbols, exact numbers, names, and spelling aliases", () => {
  assert.ok(matchesQuery(ELEMENT_BY_Z[26], "  Fe  "));
  assert.ok(matchesQuery(ELEMENT_BY_Z[26], "26"));
  assert.ok(matchesQuery(ELEMENT_BY_Z[26], "iron"));
  assert.ok(!matchesQuery(ELEMENT_BY_Z[26], "2"));
  assert.ok(matchesQuery(ELEMENT_BY_Z[13], "aluminum"));
  assert.ok(matchesQuery(ELEMENT_BY_Z[55], "cesium"));
  assert.ok(matchesQuery(ELEMENT_BY_Z[16], "sulphur"));
  assert.equal(ELEMENTS.filter((e) => matchesQuery(e, "unobtainium")).length, 0);
});

test("keyboard movement skips gaps and navigates detached rows without wrapping boundaries", () => {
  assert.equal(neighbour(1, "ArrowRight"), 2);
  assert.equal(neighbour(2, "ArrowDown"), 10);
  assert.equal(neighbour(3, "ArrowUp"), 1);
  assert.equal(neighbour(89, "ArrowUp"), 57);
  assert.equal(neighbour(71, "ArrowDown"), 103);
  assert.equal(neighbour(1, "ArrowLeft"), 1);
  assert.equal(neighbour(103, "ArrowDown"), 103);
  assert.equal(neighbour(14, "Home"), 11);
  assert.equal(neighbour(14, "End"), 18);
  for (const e of ELEMENTS)
    for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"])
      assert.ok(ELEMENT_BY_Z[neighbour(e.z, key)]);
});

test("guided lessons have valid examples, highlights, and unambiguous answer indexes", () => {
  assert.equal(LESSONS.length, 4);
  assert.equal(new Set(LESSONS.map((l) => l.id)).size, 4);
  for (const lesson of LESSONS) {
    for (const z of [...lesson.examples, ...lesson.highlight]) assert.ok(ELEMENT_BY_Z[z]);
    assert.ok(lesson.answer >= 0 && lesson.answer < lesson.options.length);
    assert.ok(lesson.feedback.length > 60 && lesson.caveat.length > 60);
  }
  assert.deepEqual(LESSONS[1].highlight, [3, 11, 19, 37, 55, 87]);
  assert.deepEqual(LESSONS[2].highlight, [11, 12, 13, 14, 15, 16, 17, 18]);
});
