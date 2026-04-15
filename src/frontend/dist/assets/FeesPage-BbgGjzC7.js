import { r as reactExports, j as jsxRuntimeExports } from "./index-DKv-jy6g.js";
import { L as Layout, g as useFees, c as useFeesSummary } from "./Layout-gtF-FtvG.js";
import { C as CircleAlert } from "./circle-alert-CwLBWNFt.js";
import { c as createLucideIcon } from "./useAuth-De_HoJZa.js";
import { C as CalendarDays } from "./calendar-days-ClZikKb2.js";
import { C as CircleCheck } from "./circle-check-C80yvRqZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
];
const Receipt = createLucideIcon("receipt", __iconNode);
const FILTER_TABS = ["All", "Paid", "Pending", "Overdue"];
function formatAmount(n) {
  return `₹${n.toLocaleString("en-IN")}`;
}
function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function StatusBadge({ status }) {
  const map = {
    Paid: "status-badge status-paid",
    Pending: "status-badge status-pending",
    Overdue: "status-badge status-overdue"
  };
  const icons = {
    Paid: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3 mr-1" }),
    Pending: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 mr-1" }),
    Overdue: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-3 h-3 mr-1" })
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: map[status], children: [
    icons[status],
    status
  ] });
}
function FeeCard({ fee, index }) {
  const borderColor = fee.status === "Paid" ? "border-l-[oklch(0.6_0.18_150)]" : fee.status === "Overdue" ? "border-l-destructive" : "border-l-[oklch(0.72_0.15_85)]";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `fees.item.${index}`,
      className: `bg-card rounded-2xl shadow-sm border border-border border-l-4 ${borderColor} p-4 flex items-start justify-between gap-3 transition-smooth hover:shadow-md`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 min-w-0 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 mt-0.5 w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Receipt, { className: "w-4 h-4 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground font-display leading-tight", children: fee.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-3 h-3" }),
                "Due ",
                formatDate(fee.dueDate)
              ] }),
              fee.paidDate && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3 h-3" }),
                "Paid ",
                formatDate(fee.paidDate)
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-bold text-foreground font-display", children: formatAmount(fee.amount) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: fee.status })
        ] })
      ]
    }
  );
}
function EmptyState({ filter }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "fees.empty_state",
      className: "flex flex-col items-center justify-center py-12 px-4 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "w-6 h-6 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground font-display", children: [
          "No ",
          filter === "All" ? "" : filter.toLowerCase(),
          " fees"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: filter === "Paid" ? "You haven't paid any fees yet." : filter === "Pending" ? "No pending fees — you're all caught up!" : filter === "Overdue" ? "No overdue fees. Great job staying on track!" : "No fee records found." })
      ]
    }
  );
}
function FeesPage() {
  const summary = useFeesSummary();
  const fees = useFees();
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const paidPct = Math.round(summary.paidAmount / summary.totalAmount * 100);
  const filteredFees = activeFilter === "All" ? fees : fees.filter((f) => f.status === activeFilter);
  const overdueCount = fees.filter((f) => f.status === "Overdue").length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Fees", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "px-4 pt-4 pb-8 space-y-4 max-w-lg mx-auto",
      "data-ocid": "fees.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-2xl shadow-md overflow-hidden",
            style: { background: "oklch(0.45 0.2 265)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-5 pb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs font-semibold uppercase tracking-widest",
                    style: { color: "oklch(0.85 0.08 265)" },
                    children: "Academic Year 2025–26"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl font-bold font-display text-white", children: formatAmount(summary.totalAmount) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm mt-0.5",
                        style: { color: "oklch(0.82 0.08 265)" },
                        children: "Total Annual Fees"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-bold font-display text-white", children: [
                      paidPct,
                      "%"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs",
                        style: { color: "oklch(0.82 0.08 265)" },
                        children: "paid"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "mt-4 h-2.5 rounded-full overflow-hidden",
                    style: { background: "oklch(0.35 0.15 265)" },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "h-full rounded-full transition-all duration-700",
                        style: {
                          width: `${paidPct}%`,
                          background: "oklch(0.75 0.18 150)"
                        }
                      }
                    )
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "grid grid-cols-2 divide-x",
                  style: {
                    background: "oklch(0.38 0.18 265)",
                    borderColor: "oklch(0.32 0.16 265)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-3 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-base font-bold font-display",
                          style: { color: "oklch(0.75 0.18 150)" },
                          children: formatAmount(summary.paidAmount)
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs mt-0.5",
                          style: { color: "oklch(0.75 0.06 265)" },
                          children: "Paid"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-3 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-base font-bold font-display",
                          style: { color: "oklch(0.75 0.15 85)" },
                          children: formatAmount(summary.pendingAmount)
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs mt-0.5",
                          style: { color: "oklch(0.75 0.06 265)" },
                          children: "Pending"
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        overdueCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-destructive/10 border border-destructive/20 rounded-2xl px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-destructive", children: overdueCount === 1 ? "You have 1 overdue fee. Please clear it to avoid penalties." : `You have ${overdueCount} overdue fees. Please clear them to avoid penalties.` })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-1.5 bg-muted/60 rounded-2xl p-1",
            "data-ocid": "fees.filter.tab",
            role: "tablist",
            children: FILTER_TABS.map((tab) => {
              const count = tab === "All" ? fees.length : fees.filter((f) => f.status === tab).length;
              const isActive = activeFilter === tab;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  role: "tab",
                  "aria-selected": isActive,
                  "data-ocid": `fees.tab.${tab.toLowerCase()}`,
                  type: "button",
                  onClick: () => setActiveFilter(tab),
                  className: `flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl transition-smooth ${isActive ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
                  children: [
                    tab,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[10px] font-bold px-1.5 py-0.5 rounded-full ${isActive ? tab === "Paid" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300" : tab === "Overdue" ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300" : tab === "Pending" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" : "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`,
                        children: count
                      }
                    )
                  ]
                },
                tab
              );
            })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "fees.list", children: filteredFees.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl border border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { filter: activeFilter }) }) : filteredFees.map((fee, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(FeeCard, { fee, index: i + 1 }, fee.id)) })
      ]
    }
  ) });
}
export {
  FeesPage as default
};
