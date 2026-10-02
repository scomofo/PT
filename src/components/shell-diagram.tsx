import type { ElementData } from "@/lib/elements";
import { CAT_FILL, CAT_STROKE } from "@/components/category-styles";

type ShellDiagramProps = {
  element: ElementData;
};

export function ShellDiagram({ element }: ShellDiagramProps) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const rings = element.shells;
  const count = Math.max(rings.length, 1);
  const outer = 96;
  const inner = 18;
  const step = count === 1 ? 0 : (outer - inner) / (count - 1);

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="mx-auto h-44 w-44 text-subtle"
      role="img"
      aria-label={`Electron shells for ${element.name}: ${rings.join(", ")}`}
    >
      {rings.map((electrons, i) => {
        const r = count === 1 ? outer : inner + step * i;
        const dots = Math.min(electrons, 32);
        return (
          <g key={i}>
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              className="stroke-border-strong"
              strokeWidth="1"
            />
            {Array.from({ length: dots }, (_, k) => {
              const angle = (Math.PI * 2 * k) / dots - Math.PI / 2;
              const x = cx + r * Math.cos(angle);
              const y = cy + r * Math.sin(angle);
              return (
                <circle
                  key={k}
                  cx={x}
                  cy={y}
                  r={dots > 24 ? 2 : 2.4}
                  className={CAT_FILL[element.category]}
                />
              );
            })}
          </g>
        );
      })}
      <circle
        cx={cx}
        cy={cy}
        r={12}
        className={`${CAT_STROKE[element.category]} fill-elevated`}
        strokeWidth="1.5"
      />
      <text
        x={cx}
        y={cy + 1}
        textAnchor="middle"
        dominantBaseline="middle"
        className="fill-fg"
        style={{ fontSize: element.symbol.length > 2 ? 8 : 10, fontWeight: 500 }}
      >
        {element.symbol}
      </text>
    </svg>
  );
}
