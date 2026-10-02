import { ArrowLeftRight } from "lucide-react";
import { ELEMENTS, ELEMENT_BY_Z, type ElementData } from "@/lib/elements";
import { massLabel, outerShell, phaseLabel } from "@/lib/chemistry-learning";
import { ShellDiagram } from "@/components/shell-diagram";
import { CAT_TEXT } from "@/components/category-styles";

export function ComparePanel({
  pair,
  onPair,
  onSelect,
}: {
  pair: [number, number];
  onPair: (pair: [number, number]) => void;
  onSelect: (z: number) => void;
}) {
  const a = ELEMENT_BY_Z[pair[0]],
    b = ELEMENT_BY_Z[pair[1]];
  const rows: { label: string; value: (e: ElementData) => string }[] = [
    { label: "Protons / neutral electrons", value: (e) => String(e.z) },
    { label: "Group / period", value: (e) => `${e.group ?? "Detached series"} / ${e.period}` },
    { label: "Mass value¹", value: (e) => `${e.mass} · ${massLabel(e)}` },
    { label: "State at 0 °C, 100 kPa²", value: phaseLabel },
    { label: "Outermost shell electrons³", value: (e) => String(outerShell(e)) },
    { label: "Electron configuration", value: (e) => e.config },
  ];
  return (
    <section className="compare-panel" aria-labelledby="compare-title">
      <div className="compare-intro">
        <p className="eyebrow flex items-center gap-2">
          <ArrowLeftRight size={14} /> SIDE BY SIDE
        </p>
        <h2 id="compare-title">Notice the differences.</h2>
        <p>
          Choose two elements. Look for shared groups, changing proton counts, and different
          electron arrangements.
        </p>
        <div className="flex flex-wrap gap-2">
          <button type="button" className="sample-button" onClick={() => onPair([11, 19])}>
            Same family · Na / K
          </button>
          <button type="button" className="sample-button" onClick={() => onPair([11, 17])}>
            Same period · Na / Cl
          </button>
        </div>
      </div>
      <div className="comparison-scroll">
        <table className="comparison-table">
          <caption className="sr-only">
            Comparison of {a.name} and {b.name}
          </caption>
          <thead>
            <tr>
              <td />
              {[a, b].map((e, i) => (
                <th scope="col" key={i}>
                  <label>
                    <span className="sr-only">{i === 0 ? "First" : "Second"} element</span>
                    <select
                      value={pair[i]}
                      onChange={(event) => {
                        const next: [number, number] = [...pair];
                        next[i] = Number(event.target.value);
                        onPair(next);
                      }}
                    >
                      {ELEMENTS.map((el) => (
                        <option key={el.z} value={el.z}>
                          {el.z} · {el.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => onSelect(e.z)}
                    className={`compare-symbol ${CAT_TEXT[e.category]}`}
                  >
                    {e.symbol}
                    <span>Open details</span>
                  </button>
                  <ShellDiagram element={e} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>{row.value(a)}</td>
                <td>{row.value(b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="comparison-note">
        ¹ Relative atomic weights have no unit; bracketed integers are isotope mass numbers. ² Some
        heavy-element states are predictions. ³ Outermost-shell counts are not a universal rule for
        valence or ion charge. Configurations for elements 104–118 are model predictions; published
        sources can differ.
      </p>
    </section>
  );
}
