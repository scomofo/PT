import { CATEGORY_META, type ElementData } from "@/lib/elements";
import { CAT_BAR, CAT_WASH, CAT_WASH_HOT } from "@/components/category-styles";
import { cn } from "@/lib/utils";

type ElementCellProps = {
  element: ElementData;
  selected: boolean;
  dimmed: boolean;
  onSelect: (z: number) => void;
};

export function ElementCell({ element, selected, dimmed, onSelect }: ElementCellProps) {
  return (
    <button
      type="button"
      data-z={element.z}
      aria-pressed={selected}
      aria-label={`${element.name}, ${element.symbol}, atomic number ${element.z}, ${CATEGORY_META[element.category].label}`}
      onClick={() => onSelect(element.z)}
      className={cn(
        "relative flex h-full min-h-11 w-full flex-col items-stretch justify-between overflow-hidden rounded-sm px-1 py-0.5 text-left lg:rounded-md lg:px-1.5 lg:py-1",
        "text-fg shadow-border",
        "transition-[opacity,transform,box-shadow,background-color] duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        "active:scale-[0.96]",
        CAT_WASH[element.category],
        selected && CAT_WASH_HOT[element.category],
        selected && "z-10 shadow-border-hover ring-1 ring-fg/35",
        dimmed && "opacity-20",
        !dimmed && "hover:shadow-border-hover",
      )}
    >
      <span
        className={cn("absolute inset-x-0 top-0 h-px", CAT_BAR[element.category])}
        aria-hidden="true"
      />
      <span className="text-2xs tabular-nums leading-none text-muted">{element.z}</span>
      <span className="font-medium leading-none tracking-tight lg:text-lg">{element.symbol}</span>
      <span className="hidden w-full truncate text-2xs leading-none text-muted lg:block">
        {element.name}
      </span>
    </button>
  );
}
