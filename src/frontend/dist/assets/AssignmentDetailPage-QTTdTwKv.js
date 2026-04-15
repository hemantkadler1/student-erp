import { a as useParams, u as useRouter, j as jsxRuntimeExports } from "./index-DKv-jy6g.js";
import { c as createLucideIcon, B as BookOpen, a as Button } from "./useAuth-De_HoJZa.js";
import { h as useAssignmentById, L as Layout, F as FileText } from "./Layout-gtF-FtvG.js";
import { A as ArrowLeft } from "./arrow-left-ZQXMSDT1.js";
import { C as Calendar } from "./calendar-CGNtATLD.js";
import { C as CircleAlert } from "./circle-alert-CwLBWNFt.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode);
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
function AssignmentDetailPage() {
  const { id } = useParams({ strict: false });
  const router = useRouter();
  const assignment = useAssignmentById(Number(id));
  if (!assignment) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Assignment", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center min-h-64 px-4 text-center",
        "data-ocid": "assignment_detail.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 40, className: "text-muted-foreground mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "Assignment not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 mb-4", children: "This assignment may have been removed or the link is incorrect." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "ghost",
              onClick: () => router.navigate({ to: "/assignments" }),
              "data-ocid": "assignment_detail.back_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 15, className: "mr-1.5" }),
                "Back to Assignments"
              ]
            }
          )
        ]
      }
    ) });
  }
  const overdue = isOverdue(assignment.dueDate, assignment.status);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Assignment Detail", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "px-4 pt-4 pb-6 space-y-4",
      "data-ocid": "assignment_detail.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => router.navigate({ to: "/assignments" }),
            "data-ocid": "assignment_detail.back_button",
            className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Back to Assignments" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-md border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full", children: assignment.subject }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-lg font-bold font-display text-foreground mt-2 leading-tight", children: assignment.title })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: assignment.status, overdue })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-2 mt-3 text-xs ${overdue ? "text-red-500 font-medium" : "text-muted-foreground"}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 13 }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  "Due: ",
                  assignment.dueDate
                ] }),
                overdue && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 12, className: "ml-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Past due" })
                ] })
              ]
            }
          )
        ] }),
        overdue && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-2xl px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 16, className: "text-red-500 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-red-700 dark:text-red-400", children: "Assignment Overdue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-red-600 dark:text-red-300 mt-0.5", children: "The due date has passed. Contact your teacher to discuss submission options." })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl shadow-sm border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 14, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground font-display", children: "Description" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: assignment.description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-2xl border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { size: 14, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground font-display", children: "Instructions" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: assignment.instructions })
        ] }),
        assignment.status === "Submitted" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl px-4 py-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-emerald-500 text-lg", children: "✓" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-emerald-700 dark:text-emerald-400", children: "Submitted" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-emerald-600 dark:text-emerald-300 mt-0.5", children: "Your submission has been recorded successfully." })
          ] })
        ] })
      ]
    }
  ) });
}
export {
  AssignmentDetailPage as default
};
