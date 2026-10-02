import { useCallback, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Grid2X2, ArrowLeftRight, ArrowRight, RotateCcw } from "lucide-react";
import { ElementDetail } from "@/components/element-detail";
import { PeriodicTable } from "@/components/periodic-table";
import { TableChrome } from "@/components/table-chrome";
import { LearningPanel } from "@/components/learning-panel";
import { ComparePanel } from "@/components/compare-panel";
import { LESSONS } from "@/lib/chemistry-learning";
import { ELEMENT_BY_Z, ELEMENTS, matchesQuery, type Category } from "@/lib/elements";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({ component: Home });
type Mode = "explore" | "learn" | "compare";
const MODES = [
  { id: "explore", label: "Explore", icon: Grid2X2 },
  { id: "learn", label: "Learn", icon: BookOpen },
  { id: "compare", label: "Compare", icon: ArrowLeftRight },
] as const;

function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [selectedZ, setSelectedZ] = useState<number | null>(null);
  const [mode, setMode] = useState<Mode>("explore");
  const [lessonIndex, setLessonIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [pair, setPair] = useState<[number, number]>([11, 17]);
  const matches = useMemo(
    () =>
      ELEMENTS.filter(
        (el) => (category === "all" || el.category === category) && matchesQuery(el, query),
      ),
    [query, category],
  );
  const matchSet = useMemo(() => new Set(matches.map((el) => el.z)), [matches]);
  const selected = selectedZ ? ELEMENT_BY_Z[selectedZ] : null;
  const filtering = Boolean(query.trim()) || category !== "all";
  const lesson = LESSONS[lessonIndex];
  const closeDetails = useCallback(() => setSelectedZ(null), []);
  const reset = () => {
    setQuery("");
    setCategory("all");
  };
  const changeMode = (next: Mode) => {
    setMode(next);
    reset();
  };

  return (
    <main className="app-shell">
      <a href="#table" className="skip-link">
        Skip to periodic table
      </a>
      <div className="app-content">
        <TableChrome
          query={query}
          onQuery={setQuery}
          category={category}
          onCategory={setCategory}
          matchCount={matches.length}
          onSearchOpen={() => {
            if (matches[0]) setSelectedZ(matches[0].z);
          }}
        />
        <div className="workspace-bar">
          <nav className="mode-switch" aria-label="Workspace">
            {MODES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => changeMode(id)}
                className={cn("mode-button", mode === id && "is-active")}
              >
                <Icon size={16} aria-hidden="true" />
                {label}
              </button>
            ))}
          </nav>
          <p className="workspace-hint">
            {mode === "learn"
              ? "Small steps. Real understanding."
              : mode === "compare"
                ? "Two elements. A closer look."
                : "Select an element to look inside."}
          </p>
        </div>
        {mode === "learn" && (
          <LearningPanel
            answers={answers}
            setAnswers={setAnswers}
            index={lessonIndex}
            onIndex={setLessonIndex}
            onSelect={setSelectedZ}
          />
        )}
        {mode === "compare" && (
          <ComparePanel pair={pair} onPair={setPair} onSelect={setSelectedZ} />
        )}
        <section id="table" aria-label="Explore the elements" className="table-workspace">
          <div className="table-toolbar">
            <span className="eyebrow">
              {mode === "learn"
                ? `HIGHLIGHTED · ${lesson.title}`
                : mode === "compare"
                  ? "YOUR TWO ELEMENTS ARE HIGHLIGHTED"
                  : "THE PERIODIC TABLE"}
            </span>
            <span className="table-key">
              Columns = groups <span aria-hidden="true">·</span> Rows = periods
            </span>
          </div>
          {filtering && (
            <div className="filter-status" role="status">
              <span>
                <strong>{matches.length}</strong> {matches.length === 1 ? "match" : "matches"}
                {matches.length === 0
                  ? ". Try another name, symbol, or atomic number."
                  : ". Non-matching elements remain in place for context."}
              </span>
              <button type="button" onClick={reset} className="text-action flex items-center gap-1">
                <RotateCcw size={13} />
                Reset filters
              </button>
            </div>
          )}
          <div className="table-scroll">
            <PeriodicTable
              selectedZ={selectedZ}
              dimmed={(el) =>
                filtering
                  ? !matchSet.has(el.z)
                  : mode === "learn"
                    ? !lesson.highlight.includes(el.z)
                    : mode === "compare"
                      ? !pair.includes(el.z)
                      : false
              }
              onSelect={setSelectedZ}
              onFilterSeries={setCategory}
            />
          </div>
          <div className="table-footnote">
            <p>
              Use arrow keys to move between elements; Enter opens details. Detached rows continue
              periods 6 and 7.
            </p>
            <span className="text-muted">118 elements · 18 groups · 7 periods</span>
          </div>
        </section>
        {mode === "explore" && (
          <button type="button" className="learn-invitation" onClick={() => changeMode("learn")}>
            <BookOpen size={20} aria-hidden="true" />
            <span>
              <strong>Start with the basics.</strong> Four short lessons turn the table into a map
              you can read.
            </span>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        )}
        <footer className="app-footer">
          <p>
            Built for curiosity. Values are reference data, not instructions for handling chemicals.
          </p>
          <div>
            <a
              href="https://www.ciaaw.org/abridged-atomic-weights.htm"
              target="_blank"
              rel="noreferrer"
            >
              Atomic weights · CIAAW
            </a>
            <a
              href="https://iupac.org/what-we-do/periodic-table-of-elements/"
              target="_blank"
              rel="noreferrer"
            >
              Table conventions · IUPAC
            </a>
          </div>
        </footer>
      </div>
      <ElementDetail
        element={selected}
        onClose={closeDetails}
        onNavigate={setSelectedZ}
        onCompare={(z) => {
          setPair([z, z === 17 ? 11 : 17]);
          changeMode("compare");
          setSelectedZ(null);
        }}
      />
    </main>
  );
}
