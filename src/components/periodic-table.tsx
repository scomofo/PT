import { ElementCell } from "@/components/element-cell";
import {
  ELEMENTS,
  gridPosition,
  type Category,
  type ElementData,
} from "@/lib/elements";
import { cn } from "@/lib/utils";

const GROUPS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];

function gridPlacement(col: number, row: number): { gridColumn: number; gridRow: number } {
  return { gridColumn: col + 1, gridRow: row + 1 };
}

type PeriodicTableProps = {
  selectedZ: number | null;
  dimmed: (el: ElementData) => boolean;
  onSelect: (z: number) => void;
  onFilterSeries: (category: Category) => void;
};

export function PeriodicTable({
  selectedZ,
  dimmed,
  onSelect,
  onFilterSeries,
}: PeriodicTableProps) {
  return (
    <div className="periodic-grid" role="grid" aria-label="Periodic table of the elements">
      {GROUPS.map((g) => (
        <div
          key={`g-${g}`}
          role="columnheader"
          className="flex items-end justify-center pb-0.5 text-2xs tabular-nums text-subtle"
          style={{ gridColumn: g + 1, gridRow: 1 }}
        >
          {g}
        </div>
      ))}

      {[1, 2, 3, 4, 5, 6, 7].map((p) => (
        <div
          key={`p-${p}`}
          className="flex items-center justify-center text-2xs tabular-nums text-subtle"
          style={{ gridColumn: 1, gridRow: p + 1 }}
        >
          {p}
        </div>
      ))}

      <div
        className="flex items-center justify-center text-2xs text-subtle"
        style={{ gridColumn: 1, gridRow: 10 }}
        aria-hidden="true"
      >
        *
      </div>
      <div
        className="flex items-center justify-center text-2xs text-subtle"
        style={{ gridColumn: 1, gridRow: 11 }}
        aria-hidden="true"
      >
        **
      </div>

      <PointerCell
        col={3}
        row={6}
        label="57–71"
        series="Lanthanides"
        onClick={() => onFilterSeries("lanthanide")}
      />
      <PointerCell
        col={3}
        row={7}
        label="89–103"
        series="Actinides"
        onClick={() => onFilterSeries("actinide")}
      />

      {ELEMENTS.map((el) => {
        const { col, row } = gridPosition(el);
        const place = gridPlacement(col, row);
        return (
          <div key={el.z} role="gridcell" style={place}>
            <ElementCell
              element={el}
              selected={selectedZ === el.z}
              dimmed={dimmed(el)}
              onSelect={onSelect}
            />
          </div>
        );
      })}
    </div>
  );
}

function PointerCell({
  col,
  row,
  label,
  series,
  onClick,
}: {
  col: number;
  row: number;
  label: string;
  series: string;
  onClick: () => void;
}) {
  const place = gridPlacement(col, row);
  return (
    <button
      type="button"
      onClick={onClick}
      style={place}
      aria-label={`Show ${series}`}
      className={cn(
        "flex h-full min-h-11 flex-col items-center justify-center rounded-sm px-0.5",
        "text-2xs leading-tight text-muted",
        "shadow-border transition-[background-color,box-shadow] duration-150 ease-out",
        "hover:bg-elevated hover:text-fg hover:shadow-border-hover",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        "active:scale-[0.96]",
      )}
    >
      <span className="tabular-nums">{label}</span>
      <span className="hidden truncate lg:block">{series === "Lanthanides" ? "Ln" : "An"}</span>
    </button>
  );
}
