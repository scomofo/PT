import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ElementDetail } from "@/components/element-detail";
import { PeriodicTable } from "@/components/periodic-table";
import { TableChrome } from "@/components/table-chrome";
import {
  ELEMENT_BY_Z,
  ELEMENTS,
  matchesQuery,
  type Category,
} from "@/lib/elements";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [selectedZ, setSelectedZ] = useState<number | null>(null);

  const matches = useMemo(() => {
    return ELEMENTS.filter((el) => {
      if (category !== "all" && el.category !== category) return false;
      return matchesQuery(el, query);
    });
  }, [query, category]);

  const matchSet = useMemo(() => new Set(matches.map((el) => el.z)), [matches]);
  const selected = selectedZ ? (ELEMENT_BY_Z[selectedZ] ?? null) : null;
  const filtering = Boolean(query.trim()) || category !== "all";

  return (
    <main className="min-h-dvh bg-bg text-fg">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-5 pb-16 md:px-6 md:py-8">
        <TableChrome
          query={query}
          onQuery={setQuery}
          category={category}
          onCategory={setCategory}
          matchCount={matches.length}
        />

        <p className="text-xs text-subtle md:hidden">Swipe the table sideways to see every group.</p>

        <div className="table-scroll rounded-lg bg-surface p-2 md:rounded-xl md:p-3">
          <PeriodicTable
            selectedZ={selectedZ}
            dimmed={(el) => filtering && !matchSet.has(el.z)}
            onSelect={(z) => setSelectedZ((cur) => (cur === z ? null : z))}
            onFilterSeries={setCategory}
          />
        </div>
      </div>

      <ElementDetail element={selected} onClose={() => setSelectedZ(null)} />
    </main>
  );
}
