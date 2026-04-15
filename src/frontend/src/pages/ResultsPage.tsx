import { Link } from "@tanstack/react-router";
import { BookOpen, ChevronRight, GraduationCap, Trophy } from "lucide-react";
import { useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { useExamResults, useExamSummary } from "../hooks/useBackend";
import type { ExamResult } from "../types";

// Grade badge with proper colors per spec
function GradeBadge({ grade }: { grade: string }) {
  const base =
    "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold";
  const tier = grade.startsWith("A")
    ? `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300`
    : grade.startsWith("B")
      ? `${base} bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300`
      : grade.startsWith("C")
        ? `${base} bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300`
        : `${base} bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300`;
  return <span className={tier}>{grade}</span>;
}

// Percentage bar color
function pctColor(pct: number) {
  if (pct >= 80) return "bg-emerald-500";
  if (pct >= 60) return "bg-indigo-500";
  if (pct >= 40) return "bg-amber-500";
  return "bg-red-500";
}

const TERM_FILTERS = ["All", "Mid-Term", "Final"] as const;
type TermFilter = (typeof TERM_FILTERS)[number];

function matchesTerm(result: ExamResult, filter: TermFilter): boolean {
  if (filter === "All") return true;
  if (filter === "Mid-Term")
    return result.examName.toLowerCase().includes("mid");
  if (filter === "Final")
    return result.examName.toLowerCase().includes("final");
  return true;
}

export default function ResultsPage() {
  const summary = useExamSummary();
  const results = useExamResults();

  const [termFilter, setTermFilter] = useState<TermFilter>("All");
  const [subjectFilter, setSubjectFilter] = useState<string>("All");

  const subjects = useMemo(() => {
    const unique = Array.from(new Set(results.map((r) => r.subject)));
    return ["All", ...unique.sort()];
  }, [results]);

  const filtered = useMemo(
    () =>
      results.filter(
        (r) =>
          matchesTerm(r, termFilter) &&
          (subjectFilter === "All" || r.subject === subjectFilter),
      ),
    [results, termFilter, subjectFilter],
  );

  // Group filtered by term
  const byTerm = useMemo(() => {
    const map: Record<string, ExamResult[]> = {};
    for (const r of filtered) {
      if (!map[r.term]) map[r.term] = [];
      map[r.term].push(r);
    }
    return map;
  }, [filtered]);

  const terms = Object.keys(byTerm).sort().reverse();
  const passRate =
    summary.totalExams > 0
      ? Math.round((summary.passedExams / summary.totalExams) * 100)
      : 0;

  return (
    <Layout title="Exam Results">
      <div className="px-4 pt-4 pb-6 space-y-4" data-ocid="results.page">
        {/* GPA Summary Card */}
        <div
          className="rounded-2xl shadow-md p-5 text-white relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.45 0.2 265), oklch(0.55 0.18 240))",
          }}
          data-ocid="results.summary.card"
        >
          {/* Decorative circle */}
          <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
          <div className="absolute -right-2 top-12 w-20 h-20 rounded-full bg-white/5 pointer-events-none" />

          <div className="flex items-start gap-4">
            {/* GPA big number */}
            <div className="shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur flex flex-col items-center justify-center">
                <span className="text-3xl font-bold font-display leading-none">
                  {summary.gpa.toFixed(1)}
                </span>
                <span className="text-[10px] opacity-70 mt-0.5 font-medium">
                  GPA
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold opacity-80 mb-2">
                Academic Performance
              </p>
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-white/15 rounded-xl py-2 text-center">
                  <p className="text-xl font-bold font-display">
                    {summary.totalExams}
                  </p>
                  <p className="text-[10px] opacity-70">Total</p>
                </div>
                <div className="bg-white/15 rounded-xl py-2 text-center">
                  <p className="text-xl font-bold font-display">
                    {summary.passedExams}
                  </p>
                  <p className="text-[10px] opacity-70">Passed</p>
                </div>
                <div className="bg-white/15 rounded-xl py-2 text-center">
                  <p className="text-xl font-bold font-display">{passRate}%</p>
                  <p className="text-[10px] opacity-70">Pass Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Term Filter Tabs */}
        <div
          className="flex gap-1 bg-muted/60 rounded-2xl p-1"
          data-ocid="results.term.tab"
          role="tablist"
        >
          {TERM_FILTERS.map((t) => (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={termFilter === t}
              data-ocid={`results.term_tab.${t.toLowerCase().replace("-", "_")}`}
              onClick={() => setTermFilter(t)}
              className={`flex-1 text-sm font-semibold py-2 rounded-xl transition-smooth ${
                termFilter === t
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Subject Filter Chips */}
        <div
          className="flex gap-2 overflow-x-auto pb-1 no-scrollbar"
          data-ocid="results.subject.filter"
          aria-label="Filter by subject"
        >
          {subjects.map((s) => (
            <button
              key={s}
              type="button"
              data-ocid={`results.subject_chip.${s.toLowerCase().replace(/\s+/g, "_")}`}
              onClick={() => setSubjectFilter(s)}
              className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth ${
                subjectFilter === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Results List */}
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 text-center"
            data-ocid="results.empty_state"
          >
            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-3">
              <BookOpen size={28} className="text-muted-foreground" />
            </div>
            <p className="text-foreground font-semibold">No results found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Try adjusting your filters
            </p>
            <button
              type="button"
              onClick={() => {
                setTermFilter("All");
                setSubjectFilter("All");
              }}
              data-ocid="results.clear_filters_button"
              className="mt-3 text-sm text-primary font-semibold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          terms.map((term) => (
            <div
              key={term}
              className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden"
            >
              {/* Term header */}
              <div className="px-4 py-3 border-b border-border bg-muted/30 flex items-center gap-2">
                <Trophy size={14} className="text-primary" />
                <h3 className="text-sm font-semibold text-foreground font-display">
                  {term}
                </h3>
                <span className="ml-auto text-xs text-muted-foreground font-medium">
                  {byTerm[term].length} exam
                  {byTerm[term].length !== 1 ? "s" : ""}
                </span>
              </div>

              <ul
                data-ocid={`results.${term.toLowerCase().replace(/\s+/g, "_")}.list`}
              >
                {byTerm[term].map((result, i) => {
                  const pct = Math.round(
                    (result.marksObtained / result.totalMarks) * 100,
                  );
                  return (
                    <li key={result.id} data-ocid={`results.item.${i + 1}`}>
                      <Link
                        to="/results/$id"
                        params={{ id: String(result.id) }}
                        data-ocid={`results.detail_link.${i + 1}`}
                        className="flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/20 active:bg-muted/40 transition-smooth"
                      >
                        {/* Subject icon */}
                        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                          <GraduationCap size={16} className="text-primary" />
                        </div>

                        {/* Info */}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">
                            {result.subject}
                          </p>
                          <p className="text-xs text-muted-foreground mt-0.5">
                            {result.examName} · {result.date}
                          </p>
                          {/* Mini progress bar */}
                          <div className="mt-1.5 h-1 bg-muted rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${pctColor(pct)}`}
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>

                        {/* Grade + marks */}
                        <div className="flex flex-col items-end gap-1 shrink-0">
                          <GradeBadge grade={result.grade} />
                          <span className="text-xs text-muted-foreground">
                            {result.marksObtained}/{result.totalMarks}
                          </span>
                        </div>

                        <ChevronRight
                          size={14}
                          className="text-muted-foreground shrink-0"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}
