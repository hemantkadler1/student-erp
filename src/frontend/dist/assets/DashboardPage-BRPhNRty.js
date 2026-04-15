import { j as jsxRuntimeExports, L as Link } from "./index-DKv-jy6g.js";
import { L as Layout, C as ChartColumn, a as CreditCard, F as FileText, u as useStudentProfile, b as useAttendanceSummary, c as useFeesSummary, d as useAssignments, e as useExamSummary, f as useAttendance } from "./Layout-gtF-FtvG.js";
import { B as BookOpen, G as GraduationCap } from "./useAuth-De_HoJZa.js";
import { C as Calendar } from "./calendar-CGNtATLD.js";
function AttendanceBadge({ status }) {
  const map = {
    Present: "status-badge status-present",
    Absent: "status-badge status-absent",
    Leave: "status-badge status-pending"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: map[status], children: status });
}
function SummaryCard({
  to,
  icon,
  label,
  value,
  sub,
  gradient,
  ocid
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to,
      "data-ocid": ocid,
      className: `${gradient} rounded-2xl shadow-md p-4 flex flex-col gap-1 transition-smooth active:scale-95`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 text-white mb-1", children: icon }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-white/80", children: label }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold font-display text-white leading-tight", children: value }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-white/70", children: sub })
      ]
    }
  );
}
function QuickLink({ to, icon, label, ocid, color }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Link,
    {
      to,
      "data-ocid": ocid,
      className: "flex flex-col items-center gap-1.5 transition-smooth active:scale-95",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `flex items-center justify-center w-12 h-12 rounded-2xl shadow-sm ${color}`,
            children: icon
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-muted-foreground text-center leading-tight", children: label })
      ]
    }
  );
}
function DashboardPage() {
  const profile = useStudentProfile();
  const attendance = useAttendanceSummary();
  const recentAttendance = useAttendance();
  const fees = useFeesSummary();
  const assignments = useAssignments();
  const examSummary = useExamSummary();
  const last5Attendance = recentAttendance.slice(0, 5);
  const pendingAssignments = assignments.filter((a) => a.status === "Pending").sort((a, b) => a.dueDate.localeCompare(b.dueDate)).slice(0, 3);
  const pendingCount = assignments.filter((a) => a.status === "Pending").length;
  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  function daysUntil(iso) {
    const diff = new Date(iso).getTime() - (/* @__PURE__ */ new Date()).getTime();
    const days = Math.ceil(diff / (1e3 * 60 * 60 * 24));
    if (days < 0) return "Overdue";
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `${days}d left`;
  }
  function subjectColor(subject) {
    const colors = {
      Mathematics: "bg-primary",
      Physics: "bg-[oklch(0.55_0.16_190)]",
      Chemistry: "bg-[oklch(0.6_0.18_150)]",
      English: "bg-[oklch(0.62_0.15_40)]",
      History: "bg-[oklch(0.65_0.15_60)]",
      Biology: "bg-[oklch(0.58_0.17_130)]",
      "Computer Science": "bg-accent"
    };
    return colors[subject] ?? "bg-muted-foreground";
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Dashboard", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-8 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden bg-primary rounded-2xl shadow-md px-5 py-5",
        "data-ocid": "dashboard.profile.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-8 -right-2 w-14 h-14 rounded-full bg-white/10" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 text-2xl font-bold text-white font-display shrink-0", children: profile.name.charAt(0) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-white/70 font-medium", children: "Welcome back," }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-white truncate", children: profile.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-white/80 mt-0.5", children: [
                profile.className,
                " · Section ",
                profile.section,
                " · Roll",
                " ",
                profile.rollNumber
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          to: "/attendance",
          ocid: "dashboard.attendance.card",
          gradient: "bg-[oklch(0.6_0.18_150)]",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 20 }),
          label: "Attendance",
          value: `${attendance.percentage.toFixed(0)}%`,
          sub: `${attendance.present} / ${attendance.totalDays} days`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          to: "/fees",
          ocid: "dashboard.fees.card",
          gradient: "bg-[oklch(0.72_0.15_85)]",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 20 }),
          label: "Pending Fees",
          value: `₹${(fees.pendingAmount / 1e3).toFixed(0)}k`,
          sub: `₹${(fees.paidAmount / 1e3).toFixed(0)}k paid of ₹${(fees.totalAmount / 1e3).toFixed(0)}k`
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          to: "/assignments",
          ocid: "dashboard.assignments.card",
          gradient: "bg-primary",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 20 }),
          label: "Assignments Due",
          value: `${pendingCount}`,
          sub: "pending tasks"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SummaryCard,
        {
          to: "/results",
          ocid: "dashboard.results.card",
          gradient: "bg-[oklch(0.45_0.16_190)]",
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 20 }),
          label: "GPA",
          value: examSummary.gpa.toFixed(1),
          sub: `${examSummary.passedExams}/${examSummary.totalExams} exams passed`
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl shadow-md border border-border px-4 py-4",
        "data-ocid": "dashboard.quicklinks.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: "Quick Access" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickLink,
              {
                to: "/attendance",
                ocid: "dashboard.quicklink.attendance",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { size: 22, className: "text-[oklch(0.6_0.18_150)]" }),
                label: "Attendance",
                color: "bg-[oklch(0.6_0.18_150)]/10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickLink,
              {
                to: "/fees",
                ocid: "dashboard.quicklink.fees",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { size: 22, className: "text-[oklch(0.72_0.15_85)]" }),
                label: "Fees",
                color: "bg-[oklch(0.72_0.15_85)]/10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickLink,
              {
                to: "/assignments",
                ocid: "dashboard.quicklink.assignments",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 22, className: "text-primary" }),
                label: "Assignments",
                color: "bg-primary/10"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              QuickLink,
              {
                to: "/results",
                ocid: "dashboard.quicklink.results",
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 22, className: "text-[oklch(0.45_0.16_190)]" }),
                label: "Results",
                color: "bg-[oklch(0.45_0.16_190)]/10"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl shadow-md border border-border overflow-hidden",
        "data-ocid": "dashboard.attendance.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-4 pb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 16, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground font-display", children: "Recent Attendance" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/attendance",
                "data-ocid": "dashboard.attendance.view_all_link",
                className: "text-xs font-medium text-primary transition-colors hover:text-primary/70",
                children: "View all"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: last5Attendance.map((record, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between px-4 py-3",
              "data-ocid": `dashboard.attendance.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-2 h-2 rounded-full shrink-0 ${subjectColor(record.subject)}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: record.subject }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      formatDate(record.date),
                      " · ",
                      record.dayOfWeek
                    ] })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(AttendanceBadge, { status: record.status })
              ]
            },
            `${record.date}-${record.subject}`
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card rounded-2xl shadow-md border border-border overflow-hidden",
        "data-ocid": "dashboard.assignments.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 pt-4 pb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 16, className: "text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground font-display", children: "Upcoming Assignments" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Link,
              {
                to: "/assignments",
                "data-ocid": "dashboard.assignments.view_all_link",
                className: "text-xs font-medium text-primary transition-colors hover:text-primary/70",
                children: "View all"
              }
            )
          ] }),
          pendingAssignments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex flex-col items-center justify-center px-4 py-8 text-center",
              "data-ocid": "dashboard.assignments.empty_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 32, className: "text-muted-foreground/40 mb-2" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No pending assignments" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "divide-y divide-border", children: pendingAssignments.map((a, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/assignments/$id",
              params: { id: String(a.id) },
              "data-ocid": `dashboard.assignments.item.${idx + 1}`,
              className: "flex items-start gap-3 px-4 py-3 transition-smooth hover:bg-muted/30 active:bg-muted/50",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `mt-1 w-2 h-2 rounded-full shrink-0 ${subjectColor(a.subject)}`
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: a.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: a.subject })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-foreground", children: formatDate(a.dueDate) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-xs mt-0.5 ${daysUntil(a.dueDate) === "Overdue" ? "text-destructive" : daysUntil(a.dueDate).includes("today") || daysUntil(a.dueDate).includes("tomorrow") ? "text-warning" : "text-muted-foreground"}`,
                      children: daysUntil(a.dueDate)
                    }
                  )
                ] })
              ]
            },
            a.id
          )) })
        ]
      }
    )
  ] }) });
}
export {
  DashboardPage as default
};
