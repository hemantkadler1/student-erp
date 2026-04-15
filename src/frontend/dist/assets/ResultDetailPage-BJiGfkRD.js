import { a as useParams, u as useRouter, j as jsxRuntimeExports } from "./index-DKv-jy6g.js";
import { c as createLucideIcon, a as Button, B as BookOpen } from "./useAuth-De_HoJZa.js";
import { j as useExamResultById, L as Layout, F as FileText } from "./Layout-gtF-FtvG.js";
import { A as ArrowLeft } from "./arrow-left-ZQXMSDT1.js";
import { C as Calendar } from "./calendar-CGNtATLD.js";
import { C as CircleCheck } from "./circle-check-C80yvRqZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
];
const CircleX = createLucideIcon("circle-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode);
function GradeBadge({ grade }) {
  const base = "inline-flex items-center px-3 py-1 rounded-full text-sm font-bold";
  const tier = grade.startsWith("A") ? `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300` : grade.startsWith("B") ? `${base} bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300` : grade.startsWith("C") ? `${base} bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300` : `${base} bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: tier, children: grade });
}
function pctColor(pct) {
  if (pct >= 80) return "bg-emerald-500";
  if (pct >= 60) return "bg-indigo-500";
  if (pct >= 40) return "bg-amber-500";
  return "bg-red-500";
}
function gradientFromGrade(grade) {
  if (grade.startsWith("A"))
    return "linear-gradient(135deg, oklch(0.52 0.17 160), oklch(0.42 0.15 145))";
  if (grade.startsWith("B"))
    return "linear-gradient(135deg, oklch(0.45 0.2 265), oklch(0.55 0.18 240))";
  if (grade.startsWith("C"))
    return "linear-gradient(135deg, oklch(0.72 0.15 85), oklch(0.62 0.14 70))";
  return "linear-gradient(135deg, oklch(0.55 0.22 25), oklch(0.45 0.2 20))";
}
function ResultDetailPage() {
  const { id } = useParams({ strict: false });
  const router = useRouter();
  const result = useExamResultById(Number(id));
  if (!result) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Result", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-64 px-4 text-center pt-12",
        "data-ocid": "result_detail.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 28, className: "text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Result not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "The result you're looking for doesn't exist." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              onClick: () => router.navigate({ to: "/results" }),
              "data-ocid": "result_detail.back_button",
              className: "mt-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16, className: "mr-1.5" }),
                "Back to Results"
              ]
            }
          )
        ]
      }
    ) });
  }
  const pct = Math.round(result.marksObtained / result.totalMarks * 100);
  const passed = result.marksObtained >= result.passingMarks;
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - pct / 100 * circumference;
  const detailRows = [
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14 }),
      label: "Exam Name",
      value: result.examName
    },
    { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { size: 14 }), label: "Term", value: result.term },
    { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14 }), label: "Date", value: result.date },
    { icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 14 }), label: "Subject", value: result.subject },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 14 }),
      label: "Marks Obtained",
      value: `${result.marksObtained} / ${result.totalMarks}`
    },
    {
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 14 }),
      label: "Passing Marks",
      value: String(result.passingMarks)
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Result Detail", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-8 space-y-4", "data-ocid": "result_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => router.navigate({ to: "/results" }),
        "data-ocid": "result_detail.back_button",
        className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Back to Results" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-2xl shadow-md p-5 text-white relative overflow-hidden",
        style: { background: gradientFromGrade(result.grade) },
        "data-ocid": "result_detail.score_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -right-2 bottom-4 w-20 h-20 rounded-full bg-white/5 pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0 w-24 h-24", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "96",
                  height: "96",
                  className: "-rotate-90",
                  "aria-label": `Score: ${pct}%`,
                  role: "img",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: `Score: ${pct}%` }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "48",
                        cy: "48",
                        r: radius,
                        fill: "none",
                        stroke: "rgba(255,255,255,0.2)",
                        strokeWidth: "8"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "circle",
                      {
                        cx: "48",
                        cy: "48",
                        r: radius,
                        fill: "none",
                        stroke: "rgba(255,255,255,0.85)",
                        strokeWidth: "8",
                        strokeLinecap: "round",
                        strokeDasharray: circumference,
                        strokeDashoffset: offset,
                        className: "transition-all duration-700"
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-bold font-display leading-none", children: [
                  pct,
                  "%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] opacity-70 mt-0.5", children: "score" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70 font-medium", children: result.examName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display truncate mt-0.5", children: result.subject }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mt-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl font-bold font-display", children: result.grade }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm opacity-80 mt-1", children: [
                result.marksObtained,
                " / ",
                result.totalMarks,
                " marks"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `mt-4 flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold ${passed ? "bg-white/15" : "bg-white/10"}`,
              "data-ocid": passed ? "result_detail.pass_badge" : "result_detail.fail_badge",
              children: passed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16, className: "shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Passed — great work!" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 16, className: "shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Not passed — keep practising" })
              ] })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl shadow-sm border border-border overflow-hidden",
        "data-ocid": "result_detail.details_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-3 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground font-display", children: "Exam Details" }) }),
          detailRows.map(({ icon, label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-4 py-3.5 border-b border-border last:border-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
                  icon,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: label })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: value })
              ]
            },
            label
          )),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5 border-b border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { size: 14 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Grade" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(GradeBadge, { grade: result.grade })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-3.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
              passed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 14 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 14 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "Status" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `text-sm font-semibold ${passed ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`,
                children: passed ? "Passed ✓" : "Failed ✗"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl shadow-sm border border-border p-4",
        "data-ocid": "result_detail.score_breakdown",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground font-display", children: "Score Breakdown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              pct,
              "% overall"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-3 bg-muted rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-full rounded-full transition-all duration-700 ${pctColor(pct)}`,
              style: { width: `${pct}%` }
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between mt-2 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-amber-600 dark:text-amber-400", children: [
              "Pass: ",
              result.passingMarks
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: result.totalMarks })
          ] })
        ]
      }
    ),
    result.remarks && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-muted/40 rounded-2xl border border-border p-4",
        "data-ocid": "result_detail.remarks_card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground mb-2 font-display", children: "Teacher's Remarks" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: result.remarks })
        ]
      }
    )
  ] }) });
}
export {
  ResultDetailPage as default
};
