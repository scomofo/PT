import { Search, X } from "lucide-react";
import { CAT_BAR, CAT_TEXT, CAT_WASH } from "@/components/category-styles";
import { CATEGORIES, CATEGORY_META, type Category } from "@/lib/elements";
import { cn } from "@/lib/utils";

type TableChromeProps = {
  query: string;
  onQuery: (value: string) => void;
  category: Category | "all";
  onCategory: (value: Category | "all") => void;
  matchCount: number;
  onSearchOpen: () => void;
};

export function TableChrome({
  query,
  onQuery,
  category,
  onCategory,
  matchCount,
  onSearchOpen,
}: TableChromeProps) {
  return (
    <header className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-medium tracking-widest text-muted uppercase">
            AN ELEMENT FIELD GUIDE
          </p>
          <h1 className="font-display mt-1 text-4xl font-medium tracking-tight text-fg italic md:text-5xl">
            Periodic Table
          </h1>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
            Explore the building blocks of everything. Read the patterns, compare the atoms, and
            make the chemistry click.
          </p>
        </div>

        <label className="relative block w-full md:max-w-xs">
          <span className="sr-only">Search elements</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onSearchOpen();
              }
              if (e.key === "Escape") onQuery("");
            }}
            placeholder="Name, symbol, or number"
            autoComplete="off"
            spellCheck={false}
            className="h-11 w-full rounded-md bg-elevated pr-10 pl-10 text-sm text-fg shadow-border placeholder:text-subtle transition-[box-shadow] duration-150 ease-out focus:shadow-border-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          />
          {query ? (
            <button
              type="button"
              onClick={() => onQuery("")}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-sm text-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="size-4" strokeWidth={1.75} />
            </button>
          ) : null}
        </label>
      </div>

      <div className="flex flex-col gap-3">
        <div
          className="chip-row flex flex-wrap gap-1.5"
          role="group"
          aria-label="Filter by category"
        >
          <FilterChip active={category === "all"} onClick={() => onCategory("all")} label="All" />
          {CATEGORIES.map((key) => (
            <FilterChip
              key={key}
              active={category === key}
              onClick={() => onCategory(category === key ? "all" : key)}
              label={CATEGORY_META[key].short}
              ariaLabel={CATEGORY_META[key].label}
              category={key}
            />
          ))}
        </div>
        {query || category !== "all" ? (
          <p className="sr-only" role="status">
            {matchCount} {matchCount === 1 ? "element" : "elements"}
          </p>
        ) : null}
      </div>
    </header>
  );
}

function FilterChip({
  active,
  onClick,
  label,
  ariaLabel,
  category,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  ariaLabel?: string;
  category?: Category;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={ariaLabel ?? label}
      onClick={onClick}
      className={cn(
        "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-medium",
        "transition-[background-color,color,box-shadow] duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        "active:scale-[0.96]",
        active ? "bg-accent text-accent-fg" : "bg-elevated text-muted shadow-border hover:text-fg",
        !active && category && CAT_WASH[category],
      )}
    >
      {category ? (
        <span
          className={cn("size-1.5 rounded-full", active ? "bg-accent-fg" : CAT_BAR[category])}
          aria-hidden="true"
        />
      ) : null}
      <span className={cn(!active && category && CAT_TEXT[category])}>{label}</span>
    </button>
  );
}
