import { r as reactExports, j as jsxRuntimeExports } from "./index-DKv-jy6g.js";
import { L as Layout, b as useAttendanceSummary, f as useAttendance } from "./Layout-gtF-FtvG.js";
import { C as CalendarDays } from "./calendar-days-ClZikKb2.js";
import { c as createLucideIcon, B as BookOpen } from "./useAuth-De_HoJZa.js";
import { C as ChevronRight } from "./chevron-right-DZHQs4FZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]];
const ChevronLeft = createLucideIcon("chevron-left", __iconNode);
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function parseYM(date) {
  const [y, m] = date.split("-").map(Number);
  return { year: y, month: m };
}
function StatusBadge({ status }) {
  const cls = {
    Present: "status-badge status-present",
    Absent: "status-badge status-absent",
    Leave: "status-badge status-pending"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cls[status], children: status });
}
function SummaryStat({ label, value, colorClass }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center bg-white/10 rounded-2xl py-3 px-2 gap-0.5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-2xl font-bold font-display ${colorClass}`, children: value }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-primary-foreground/70 font-medium", children: label })
  ] });
}
const FILTERS = ["All", "Present", "Absent", "Leave"];
function FilterTabs({ active, onChange, counts }) {
  const tabStyle = (f) => `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-smooth cursor-pointer select-none ${active === f ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-muted"}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "attendance.filter.tab", className: "flex gap-1.5 flex-wrap", children: FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      className: tabStyle(f),
      onClick: () => onChange(f),
      "data-ocid": `attendance.filter.${f.toLowerCase()}`,
      children: [
        f,
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs rounded-full px-1.5 py-0.5 font-bold ${active === f ? "bg-white/20" : "bg-muted text-muted-foreground"}`,
            children: counts[f]
          }
        )
      ]
    },
    f
  )) });
}
function RecordRow({ record, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "li",
    {
      "data-ocid": `attendance.item.${index}`,
      className: "flex items-center gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-muted/30 transition-colors duration-150",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex flex-col items-center justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-bold font-display text-primary leading-none", children: record.date.split("-")[2] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-medium text-primary/70 uppercase tracking-wide", children: record.dayOfWeek.slice(0, 3) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground truncate flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-3.5 h-3.5 text-muted-foreground flex-shrink-0" }),
            record.subject
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            MONTH_NAMES[Number.parseInt(record.date.split("-")[1]) - 1],
            " ",
            record.date.split("-")[2],
            ", ",
            record.date.split("-")[0]
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(StatusBadge, { status: record.status })
      ]
    }
  );
}
function AttendancePage() {
  const summary = useAttendanceSummary();
  const allRecords = useAttendance();
  const availableMonths = reactExports.useMemo(() => {
    const seen = /* @__PURE__ */ new Set();
    for (const r of allRecords) {
      const { year, month } = parseYM(r.date);
      seen.add(`${year}-${String(month).padStart(2, "0")}`);
    }
    return Array.from(seen).sort().reverse();
  }, [allRecords]);
  const [selectedMonthKey, setSelectedMonthKey] = reactExports.useState(
    availableMonths[0] ?? `${(/* @__PURE__ */ new Date()).getFullYear()}-${String((/* @__PURE__ */ new Date()).getMonth() + 1).padStart(2, "0")}`
  );
  const [activeFilter, setActiveFilter] = reactExports.useState("All");
  const selectedYear = Number.parseInt(selectedMonthKey.split("-")[0]);
  const selectedMonth = Number.parseInt(selectedMonthKey.split("-")[1]);
  const currentIdx = availableMonths.indexOf(selectedMonthKey);
  const canPrev = currentIdx < availableMonths.length - 1;
  const canNext = currentIdx > 0;
  const goToPrev = () => {
    if (canPrev) {
      setSelectedMonthKey(availableMonths[currentIdx + 1]);
      setActiveFilter("All");
    }
  };
  const goToNext = () => {
    if (canNext) {
      setSelectedMonthKey(availableMonths[currentIdx - 1]);
      setActiveFilter("All");
    }
  };
  const monthRecords = reactExports.useMemo(
    () => allRecords.filter((r) => {
      const { year, month } = parseYM(r.date);
      return year === selectedYear && month === selectedMonth;
    }),
    [allRecords, selectedYear, selectedMonth]
  );
  const counts = reactExports.useMemo(() => {
    const base = { All: monthRecords.length, Present: 0, Absent: 0, Leave: 0 };
    for (const r of monthRecords) {
      base[r.status]++;
    }
    return base;
  }, [monthRecords]);
  const filteredRecords = reactExports.useMemo(
    () => activeFilter === "All" ? monthRecords : monthRecords.filter((r) => r.status === activeFilter),
    [monthRecords, activeFilter]
  );
  const pct = summary.percentage;
  const pctColor = "text-white";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { title: "Attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-8 space-y-4", "data-ocid": "attendance.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary rounded-2xl shadow-md p-5 text-primary-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-widest text-primary-foreground/70", children: "Overall Attendance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: `text-5xl font-bold font-display mt-0.5 ${pctColor}`,
              children: [
                pct.toFixed(1),
                "%"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-7 h-7 text-primary-foreground/90" }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-white/20 rounded-full overflow-hidden mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full transition-all duration-700",
          style: {
            width: `${Math.min(pct, 100)}%`,
            background: "rgba(255,255,255,0.85)"
          }
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-4 gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryStat,
          {
            label: "Total",
            value: summary.totalDays,
            colorClass: "text-primary-foreground"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryStat,
          {
            label: "Present",
            value: summary.present,
            colorClass: "text-emerald-200"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryStat,
          {
            label: "Absent",
            value: summary.absent,
            colorClass: "text-red-200"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SummaryStat,
          {
            label: "Leave",
            value: summary.leave,
            colorClass: "text-amber-200"
          }
        )
      ] })
    ] }),
    pct < 75,
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "attendance.month_nav",
        className: "flex items-center justify-between bg-card rounded-2xl shadow-sm border border-border px-4 py-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "attendance.month_prev",
              onClick: goToPrev,
              disabled: !canPrev,
              className: "w-9 h-9 rounded-xl flex items-center justify-center transition-smooth disabled:opacity-30 hover:bg-muted disabled:cursor-not-allowed",
              "aria-label": "Previous month",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "w-5 h-5 text-foreground" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold font-display text-foreground", children: [
              MONTH_NAMES[selectedMonth - 1],
              " ",
              selectedYear
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              monthRecords.length,
              " record",
              monthRecords.length !== 1 ? "s" : "",
              " ",
              "this month"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "attendance.month_next",
              onClick: goToNext,
              disabled: !canNext,
              className: "w-9 h-9 rounded-xl flex items-center justify-center transition-smooth disabled:opacity-30 hover:bg-muted disabled:cursor-not-allowed",
              "aria-label": "Next month",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-5 h-5 text-foreground" })
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl border border-border px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      FilterTabs,
      {
        active: activeFilter,
        onChange: setActiveFilter,
        counts
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card rounded-2xl shadow-sm border border-border overflow-hidden", children: filteredRecords.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { "data-ocid": "attendance.list", children: filteredRecords.map((record, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      RecordRow,
      {
        record,
        index: i + 1
      },
      `${record.date}-${record.subject}`
    )) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "attendance.empty_state",
        className: "flex flex-col items-center justify-center py-14 px-6 text-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "w-7 h-7 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
              "No ",
              activeFilter !== "All" ? activeFilter.toLowerCase() : "",
              " ",
              "records"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: activeFilter !== "All" ? `No ${activeFilter.toLowerCase()} entries for ${MONTH_NAMES[selectedMonth - 1]}.` : `No attendance records found for ${MONTH_NAMES[selectedMonth - 1]}.` })
          ] }),
          activeFilter !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setActiveFilter("All"),
              className: "text-xs font-semibold text-primary hover:underline mt-1",
              children: "Show all records"
            }
          )
        ]
      }
    ) })
  ] }) });
}
export {
  AttendancePage as default
};
