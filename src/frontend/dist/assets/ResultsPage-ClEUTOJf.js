import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DKv-jy6g.js";
import { L as Layout, e as useExamSummary, i as useExamResults } from "./Layout-gtF-FtvG.js";
import { c as createLucideIcon, B as BookOpen, G as GraduationCap } from "./useAuth-De_HoJZa.js";
import { C as ChevronRight } from "./chevron-right-DZHQs4FZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
  ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
  ["path", { d: "M4 22h16", key: "57wxv0" }],
  ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
  ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
  ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }]
];
const Trophy = createLucideIcon("trophy", __iconNode);
function GradeBadge({ grade }) {
  const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold";
  const tier = grade.startsWith("A") ? `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300` : grade.startsWith("B") ? `${base} bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300` : grade.startsWith("C") ? `${base} bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300` : `${base} bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: tier, children: grade });
}
function pctColor(pct) {
  if (pct >= 80) return "bg-emerald-500";
  if (pct >= 60) return "bg-indigo-500";
  if (pct >= 40) return "bg-amber-500";
  return "bg-red-500";
}
const TERM_FILTERS = ["All", "Mid-Term", "Final"];
function matchesTerm(result, filter) {
  if (filter === "All") return true;
  if (filter === "Mid-Term")
    return result.examName.toLowerCase().includes("mid");
  if (filter === "Final")
    return result.examName.toLowerCase().includes("final");
  return true;
}
function ResultsPage() {
  const summary = useExamSummary();
  const results = useExamResults();
  const [termFilter, setTermFilter] = reactExports.useState("All");
  const [subjectFilter, setSubjectFilter] = reactExports.useState("All");
  const subjects = reactExports.useMemo(() => {
    const unique = Array.from(new Set(results.map((r) => r.subject)));
    return ["All", ...unique.sort()];
  }, [results]);
  const filtered = reactExports.useMemo(
    () => results.filter(
      (r) => matchesTerm(r, termFilter) && (subjectFilter === "All" || r.subject === subjectFilter)
    ),
    [results, termFilter, subjectFilter]
  );
  const byTerm = reactExports.useMemo(() => {
    const map = {};
    for (const r of filtered) {
      if (!map[r.term]) map[r.term] = [];
      map[r.term].push(r);
    }
    return map;
  }, [filtered]);
  const terms = Object.keys(byTerm).sort().reverse();
  const passRate = Math.round(summary.passedExams / summary.totalExams * 100);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Exam Results", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-6 space-y-4", "data-ocid": "results.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-2xl shadow-md p-5 text-white relative overflow-hidden",
        style: {
          background: "linear-gradient(135deg, oklch(0.45 0.2 265), oklch(0.55 0.18 240))"
        },
        "data-ocid": "results.summary.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/10 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-2 top-12 w-20 h-20 rounded-full bg-white/5 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-20 h-20 rounded-2xl bg-white/15 backdrop-blur flex flex-col items-center justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold font-display leading-none", children: summary.gpa.toFixed(1) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-70 mt-0.5 font-medium", children: "GPA" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold opacity-80 mb-2", children: "Academic Performance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/15 rounded-xl py-2 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display", children: summary.totalExams }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] opacity-70", children: "Total" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/15 rounded-xl py-2 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display", children: summary.passedExams }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] opacity-70", children: "Passed" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/15 rounded-xl py-2 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xl font-bold font-display", children: [
                    passRate,
                    "%"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] opacity-70", children: "Pass Rate" })
                ] })
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 bg-muted/60 rounded-2xl p-1",
        "data-ocid": "results.term.tab",
        role: "tablist",
        children: TERM_FILTERS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": termFilter === t,
            "data-ocid": `results.term_tab.${t.toLowerCase().replace("-", "_")}`,
            onClick: () => setTermFilter(t),
            className: `flex-1 text-sm font-semibold py-2 rounded-xl transition-smooth ${termFilter === t ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            children: t
          },
          t
        ))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-2 overflow-x-auto pb-1 no-scrollbar",
        "data-ocid": "results.subject.filter",
        "aria-label": "Filter by subject",
        children: subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": `results.subject_chip.${s.toLowerCase().replace(/\s+/g, "_")}`,
            onClick: () => setSubjectFilter(s),
            className: `shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border transition-smooth ${subjectFilter === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
            children: s
          },
          s
        ))
      }
    ),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 text-center",
        "data-ocid": "results.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 28, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "No results found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try adjusting your filters" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setTermFilter("All");
                setSubjectFilter("All");
              },
              "data-ocid": "results.clear_filters_button",
              className: "mt-3 text-sm text-primary font-semibold hover:underline",
              children: "Clear all filters"
            }
          )
        ]
      }
    ) : terms.map((term) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl shadow-sm border border-border overflow-hidden",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-3 border-b border-border bg-muted/30 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Trophy, { size: 14, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground font-display", children: term }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-auto text-xs text-muted-foreground font-medium", children: [
              byTerm[term].length,
              " exam",
              byTerm[term].length !== 1 ? "s" : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "ul",
            {
              "data-ocid": `results.${term.toLowerCase().replace(/\s+/g, "_")}.list`,
              children: byTerm[term].map((result, i) => {
                const pct = Math.round(
                  result.marksObtained / result.totalMarks * 100
                );
                return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { "data-ocid": `results.item.${i + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/results/$id",
                    params: { id: String(result.id) },
                    "data-ocid": `results.detail_link.${i + 1}`,
                    className: "flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-0 hover:bg-muted/20 active:bg-muted/40 transition-smooth",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 16, className: "text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: result.subject }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
                          result.examName,
                          " · ",
                          result.date
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 h-1 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `h-full rounded-full ${pctColor(pct)}`,
                            style: { width: `${pct}%` }
                          }
                        ) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1 shrink-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(GradeBadge, { grade: result.grade }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                          result.marksObtained,
                          "/",
                          result.totalMarks
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ChevronRight,
                        {
                          size: 14,
                          className: "text-muted-foreground shrink-0"
                        }
                      )
                    ]
                  }
                ) }, result.id);
              })
            }
          )
        ]
      },
      term
    ))
  ] }) });
}
export {
  ResultsPage as default
};
