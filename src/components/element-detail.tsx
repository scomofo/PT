import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { ShellDiagram } from "@/components/shell-diagram";
import { CAT_BAR, CAT_TEXT, CAT_WASH } from "@/components/category-styles";
import { CATEGORY_META, type ElementData } from "@/lib/elements";
import { cn } from "@/lib/utils";

type ElementDetailProps = {
  element: ElementData | null;
  onClose: () => void;
};

export function ElementDetail({ element, onClose }: ElementDetailProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = Boolean(element);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, element?.z]);

  return (
    <>
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-40 bg-bg/70 transition-opacity duration-200 ease-smooth-out",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-modal={open}
        aria-hidden={!open}
        inert={!open}
        aria-labelledby="element-heading"
        className={cn(
          "detail-sheet fixed z-50 flex flex-col bg-surface text-fg shadow-border-hover",
          "inset-x-0 bottom-0 rounded-t-xl",
          "md:inset-y-3 md:right-3 md:left-auto md:w-96 md:rounded-xl",
          "transition-[transform,opacity] duration-200 ease-smooth-out",
          open
            ? "translate-y-0 opacity-100 md:translate-x-0"
            : "pointer-events-none translate-y-4 opacity-0 md:translate-x-3 md:translate-y-0",
        )}
      >
        <div className="mx-auto mt-2 h-1 w-10 rounded-full bg-border-strong md:hidden" />
        {element ? (
          <div key={element.z} className="flex min-h-0 flex-1 flex-col overflow-y-auto p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-2xs font-medium tracking-widest text-muted uppercase">
                  {String(element.z).padStart(3, "0")} · {element.symbol}
                </p>
                <h2
                  id="element-heading"
                  className="font-display mt-1 text-3xl font-medium tracking-tight text-fg italic"
                >
                  {element.name}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close element details"
                className="flex size-11 shrink-0 items-center justify-center rounded-md text-muted transition-colors duration-150 hover:bg-elevated hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.96]"
              >
                <X className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
                  CAT_WASH[element.category],
                  CAT_TEXT[element.category],
                )}
              >
                <span className={cn("size-1.5 rounded-full", CAT_BAR[element.category])} />
                {CATEGORY_META[element.category].label}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-muted">{element.blurb}</p>

            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
              <Fact label="Atomic mass" value={element.mass} />
              <Fact label="Phase (STP)" value={capitalize(element.phase)} />
              <Fact label="Group" value={element.group ? String(element.group) : "f-block"} />
              <Fact label="Period" value={String(element.period)} />
              <Fact label="Block" value={element.block} />
              <Fact
                label="Discovered"
                value={element.year === "ancient" ? "Ancient" : String(element.year)}
              />
            </dl>

            <div className="mt-6">
              <p className="text-2xs font-medium tracking-widest text-subtle uppercase">
                Electron configuration
              </p>
              <p className="mt-1 font-medium tracking-tight text-fg">{element.config}</p>
            </div>

            <div className="mt-4 rounded-lg bg-elevated p-3">
              <p className="text-center text-2xs font-medium tracking-widest text-subtle uppercase">
                Shells · {element.shells.join(" · ")}
              </p>
              <ShellDiagram element={element} />
            </div>
          </div>
        ) : (
          <div className="p-6" />
        )}
      </aside>
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-2xs font-medium tracking-widest text-subtle uppercase">{label}</dt>
      <dd className="mt-1 text-sm font-medium tabular-nums text-fg">{value}</dd>
    </div>
  );
}

function capitalize(s: string) {
  return s.slice(0, 1).toUpperCase() + s.slice(1);
}
