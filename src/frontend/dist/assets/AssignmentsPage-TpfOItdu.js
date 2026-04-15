import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-DKv-jy6g.js";
import { L as Layout, d as useAssignments } from "./Layout-gtF-FtvG.js";
import { c as createLucideIcon, B as BookOpen } from "./useAuth-De_HoJZa.js";
import { C as CircleAlert } from "./circle-alert-CwLBWNFt.js";
import { C as ChevronRight } from "./chevron-right-DZHQs4FZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function StatusBadge({
  status,
  overdue
}) {
  if (overdue) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-badge status-overdue", children: "Overdue" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: `status-badge ${status === "Submitted" ? "status-paid" : "status-pending"}`,
      children: status
    }
  );
}
function isOverdue(dueDate, status) {
  return status === "Pending" && new Date(dueDate) < /* @__PURE__ */ new Date();
}
const TABS = ["All", "Pending", "Submitted"];
function AssignmentsPage() {
  const assignments = useAssignments();
  const [search, setSearch] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("All");
  const filtered = assignments.filter((a) => {
    const matchesTab = activeTab === "All" || a.status === activeTab;
    const q = search.toLowerCase();
    const matchesSearch = !q || a.title.toLowerCase().includes(q) || a.subject.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });
  const pendingCount = assignments.filter((a) => a.status === "Pending").length;
  const submittedCount = assignments.filter(
    (a) => a.status === "Submitted"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Assignments", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-6 space-y-4", "data-ocid": "assignments.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-amber-50 dark:bg-amber-900/20 rounded-2xl px-4 py-3 text-center border border-amber-200 dark:border-amber-800/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-amber-600 dark:text-amber-400", children: pendingCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Pending" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl px-4 py-3 text-center border border-emerald-200 dark:border-emerald-800/40", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400", children: submittedCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Submitted" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Search,
        {
          size: 16,
          className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Search by title or subject…",
          value: search,
          onChange: (e) => setSearch(e.target.value),
          "data-ocid": "assignments.search_input",
          className: "w-full pl-9 pr-4 py-2.5 text-sm bg-card border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition-smooth"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1.5 bg-muted/50 p-1 rounded-xl", role: "tablist", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        role: "tab",
        "aria-selected": activeTab === tab,
        onClick: () => setActiveTab(tab),
        "data-ocid": `assignments.filter.${tab.toLowerCase()}_tab`,
        className: `flex-1 py-1.5 text-xs font-semibold rounded-lg transition-smooth ${activeTab === tab ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
        children: tab
      },
      tab
    )) }),
    filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-14 text-center bg-card rounded-2xl border border-border shadow-sm",
        "data-ocid": "assignments.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 36, className: "text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No assignments found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Try a different filter or search term." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "bg-card rounded-2xl shadow-sm border border-border overflow-hidden",
        "data-ocid": "assignments.list",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { children: filtered.map((assignment, i) => {
          const overdue = isOverdue(
            assignment.dueDate,
            assignment.status
          );
          return /* @__PURE__ */ jsxRuntimeExports.jsx(
            "li",
            {
              "data-ocid": `assignments.item.${i + 1}`,
              className: "border-b border-border last:border-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/assignments/$id",
                  params: { id: String(assignment.id) },
                  "data-ocid": `assignments.detail_link.${i + 1}`,
                  className: "flex items-center gap-3 px-4 py-3.5 hover:bg-muted/30 active:bg-muted/50 transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full shrink-0", children: assignment.subject }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate leading-snug", children: assignment.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                        overdue && /* @__PURE__ */ jsxRuntimeExports.jsx(
                          CircleAlert,
                          {
                            size: 11,
                            className: "text-red-500 shrink-0"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "p",
                          {
                            className: `text-xs ${overdue ? "text-red-500 font-medium" : "text-muted-foreground"}`,
                            children: [
                              "Due: ",
                              assignment.dueDate
                            ]
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-1.5 shrink-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        StatusBadge,
                        {
                          status: assignment.status,
                          overdue
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        ChevronRight,
                        {
                          size: 14,
                          className: "text-muted-foreground"
                        }
                      )
                    ] })
                  ]
                }
              )
            },
            assignment.id
          );
        }) })
      }
    )
  ] }) });
}
export {
  AssignmentsPage as default
};
