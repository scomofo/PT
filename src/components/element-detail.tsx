import { useRef } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, ArrowLeft, ArrowRight, ArrowLeftRight, ExternalLink } from "lucide-react";
import { ShellDiagram } from "@/components/shell-diagram";
import { CAT_BAR, CAT_TEXT, CAT_WASH } from "@/components/category-styles";
import { CATEGORY_META, type ElementData } from "@/lib/elements";
import { massLabel, outerShell, phaseLabel } from "@/lib/chemistry-learning";
import { cn } from "@/lib/utils";

type Props = {
  element: ElementData | null;
  onClose: () => void;
  onNavigate: (z: number) => void;
  onCompare: (z: number) => void;
};

export function ElementDetail({ element, onClose, onNavigate, onCompare }: Props) {
  const previousFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  return (
    <Dialog.Root
      open={Boolean(element)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="detail-overlay" />
        <Dialog.Content
          className="detail-sheet"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            previousFocus.current = document.activeElement as HTMLElement;
            closeRef.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (previousFocus.current?.isConnected) previousFocus.current.focus();
          }}
        >
          {element && (
            <>
              <div className="detail-topbar">
                <p className="eyebrow">ELEMENT / {String(element.z).padStart(3, "0")}</p>
                <Dialog.Close
                  ref={closeRef}
                  className="icon-button"
                  aria-label="Close element details"
                >
                  <X size={20} />
                </Dialog.Close>
              </div>
              <div className="detail-scroll">
                <div className="detail-identity">
                  <span className={cn("detail-symbol", CAT_TEXT[element.category])}>
                    {element.symbol}
                  </span>
                  <div>
                    <Dialog.Title id="element-heading" className="detail-title">
                      {element.name}
                    </Dialog.Title>
                    <span
                      className={cn(
                        "family-label",
                        CAT_WASH[element.category],
                        CAT_TEXT[element.category],
                      )}
                    >
                      <span className={cn("size-1.5 rounded-full", CAT_BAR[element.category])} />
                      {CATEGORY_META[element.category].label}
                    </span>
                  </div>
                </div>
                <Dialog.Description className="detail-description">
                  {element.blurb}
                </Dialog.Description>
                <div className="atom-counts">
                  <div>
                    <strong>{element.z}</strong>
                    <span>protons</span>
                  </div>
                  <div>
                    <strong>{element.z}</strong>
                    <span>electrons · neutral</span>
                  </div>
                  <div>
                    <strong>{outerShell(element)}</strong>
                    <span>outermost shell</span>
                  </div>
                </div>
                <dl className="detail-facts">
                  <Fact label={massLabel(element)} value={element.mass} />
                  <Fact label="State · 0 °C, 100 kPa" value={phaseLabel(element)} />
                  <Fact
                    label="Group"
                    value={element.group ? String(element.group) : "Detached series"}
                  />
                  <Fact label="Period" value={String(element.period)} />
                  <Fact label="Block (table convention)" value={element.block} />
                  <Fact
                    label="Discovery date"
                    value={element.year === "ancient" ? "Known in antiquity" : String(element.year)}
                  />
                </dl>
                <p className="detail-note">
                  {element.mass.startsWith("[")
                    ? "The bracketed integer is an isotope’s mass number: protons + neutrons. This element has no standard atomic weight."
                    : "A rounded relative atomic weight, with no unit. Natural isotope mixtures can vary; this is not the mass number of a single atom."}
                </p>
                <section className="electron-section" aria-label="Electron arrangement">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="eyebrow">ELECTRON ARRANGEMENT</h3>
                    <span className="text-xs text-muted">Neutral atom</span>
                  </div>
                  <p className="electron-config">{element.config}</p>
                  <p className="detail-note">
                    Numbers label shells; letters label subshells; superscripts count electrons. A
                    bracketed symbol abbreviates a noble-gas core.
                  </p>
                  <div className="shell-panel">
                    <ShellDiagram element={element} />
                    <div className="shell-counts">
                      {element.shells.map((count, i) => (
                        <div key={i}>
                          <span>n = {i + 1}</span>
                          <strong>{count}</strong>
                        </div>
                      ))}
                    </div>
                    <p className="detail-note text-center">
                      A shell-count schematic, not electron paths or an image to scale.
                      Outermost-shell electrons alone do not determine every ion charge.
                    </p>
                  </div>
                  {element.z >= 104 && (
                    <p className="detail-note">
                      For superheavy elements, configurations and shell counts are predictions.
                      Published models can differ; these are not measured electron arrangements.
                    </p>
                  )}
                  {element.z === 103 && (
                    <p className="detail-note">
                      Lawrencium is placed in the detached actinide row here. Its predicted 7p
                      electron illustrates why table blocks and observed electron arrangements need
                      careful interpretation.
                    </p>
                  )}
                </section>
                <a
                  className="source-link"
                  href={`https://periodic-table.rsc.org/element/${element.z}/${element.name.toLowerCase()}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore {element.name} at the Royal Society of Chemistry{" "}
                  <ExternalLink size={14} />
                </a>
              </div>
              <div className="detail-actions">
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Previous element"
                  disabled={element.z === 1}
                  onClick={() => onNavigate(element.z - 1)}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  className="compare-action"
                  onClick={() => onCompare(element.z)}
                >
                  <ArrowLeftRight size={16} />
                  Compare this element
                </button>
                <button
                  type="button"
                  className="icon-button"
                  aria-label="Next element"
                  disabled={element.z === 118}
                  onClick={() => onNavigate(element.z + 1)}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
