import {
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { useAttendance, useAttendanceSummary } from "../hooks/useBackend";
import type { AttendanceRecord, AttendanceStatus } from "../types";

// ── helpers ──────────────────────────────────────────────────────────────────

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
  "December",
];

function parseYM(date: string): { year: number; month: number } {
  const [y, m] = date.split("-").map(Number);
  return { year: y, month: m };
}

// ── sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: AttendanceStatus }) {
  const cls: Record<AttendanceStatus, string> = {
    Present: "status-badge status-present",
    Absent: "status-badge status-absent",
    Leave: "status-badge status-pending",
  };
  return <span className={cls[status]}>{status}</span>;
}

interface SummaryStatProps {
  label: string;
  value: number | string;
  colorClass: string;
}

function SummaryStat({ label, value, colorClass }: SummaryStatProps) {
  return (
    <div className="flex flex-col items-center justify-center bg-white/10 rounded-2xl py-3 px-2 gap-0.5">
      <span className={`text-2xl font-bold font-display ${colorClass}`}>
        {value}
      </span>
      <span className="text-xs text-primary-foreground/70 font-medium">
        {label}
      </span>
    </div>
  );
}

type Filter = "All" | AttendanceStatus;
const FILTERS: Filter[] = ["All", "Present", "Absent", "Leave"];

interface FilterTabsProps {
  active: Filter;
  onChange: (f: Filter) => void;
  counts: Record<Filter, number>;
}

function FilterTabs({ active, onChange, counts }: FilterTabsProps) {
  const tabStyle = (f: Filter) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-semibold transition-smooth cursor-pointer select-none ${
      active === f
        ? "bg-primary text-primary-foreground shadow-sm"
        : "text-muted-foreground hover:bg-muted"
    }`;

  return (
    <div data-ocid="attendance.filter.tab" className="flex gap-1.5 flex-wrap">
      {FILTERS.map((f) => (
        <button
          key={f}
          type="button"
          className={tabStyle(f)}
          onClick={() => onChange(f)}
          data-ocid={`attendance.filter.${f.toLowerCase()}`}
        >
          {f}
          <span
            className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${
              active === f ? "bg-white/20" : "bg-muted text-muted-foreground"
            }`}
          >
            {counts[f]}
          </span>
        </button>
      ))}
    </div>
  );
}

interface RecordRowProps {
  record: AttendanceRecord;
  index: number;
}

function RecordRow({ record, index }: RecordRowProps) {
  return (
    <li
      data-ocid={`attendance.item.${index}`}
      className="flex items-center gap-3 px-4 py-3 border-b border-border last:border-0 hover:bg-muted/30 transition-colors duration-150"
    >
      {/* Date badge */}
      <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-primary/10 flex flex-col items-center justify-center">
        <span className="text-base font-bold font-display text-primary leading-none">
          {record.date.split("-")[2]}
        </span>
        <span className="text-[10px] font-medium text-primary/70 uppercase tracking-wide">
          {record.dayOfWeek.slice(0, 3)}
        </span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
          {record.subject}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {MONTH_NAMES[Number.parseInt(record.date.split("-")[1]) - 1]}{" "}
          {record.date.split("-")[2]}, {record.date.split("-")[0]}
        </p>
      </div>

      <StatusBadge status={record.status} />
    </li>
  );
}

// ── main component ────────────────────────────────────────────────────────────

export default function AttendancePage() {
  const summary = useAttendanceSummary();
  const allRecords = useAttendance();

  // Derive available months from data
  const availableMonths = useMemo(() => {
    const seen = new Set<string>();
    for (const r of allRecords) {
      const { year, month } = parseYM(r.date);
      seen.add(`${year}-${String(month).padStart(2, "0")}`);
    }
    return Array.from(seen).sort().reverse(); // newest first
  }, [allRecords]);

  // Default to the most recent month in data
  const [selectedMonthKey, setSelectedMonthKey] = useState<string>(
    availableMonths[0] ??
      `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`,
  );
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const selectedYear = Number.parseInt(selectedMonthKey.split("-")[0]);
  const selectedMonth = Number.parseInt(selectedMonthKey.split("-")[1]);

  // Navigate months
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

  // Filter by selected month
  const monthRecords = useMemo(
    () =>
      allRecords.filter((r) => {
        const { year, month } = parseYM(r.date);
        return year === selectedYear && month === selectedMonth;
      }),
    [allRecords, selectedYear, selectedMonth],
  );

  // Count per status for the selected month
  const counts: Record<Filter, number> = useMemo(() => {
    const base = { All: monthRecords.length, Present: 0, Absent: 0, Leave: 0 };
    for (const r of monthRecords) {
      base[r.status]++;
    }
    return base;
  }, [monthRecords]);

  // Apply status filter
  const filteredRecords = useMemo(
    () =>
      activeFilter === "All"
        ? monthRecords
        : monthRecords.filter((r) => r.status === activeFilter),
    [monthRecords, activeFilter],
  );

  const pct = summary.percentage;
  const pctColor = pct >= 75 ? "text-white" : "text-red-200";

  return (
    <Layout title="Attendance">
      <div className="px-4 pt-4 pb-8 space-y-4" data-ocid="attendance.page">
        {/* ── Summary Hero Card ── */}
        <div className="bg-primary rounded-2xl shadow-md p-5 text-primary-foreground">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
                Overall Attendance
              </p>
              <p
                className={`text-5xl font-bold font-display mt-0.5 ${pctColor}`}
              >
                {pct.toFixed(1)}%
              </p>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center">
              <CalendarDays className="w-7 h-7 text-primary-foreground/90" />
            </div>
          </div>

          {/* Progress bar */}
          <div className="h-2 bg-white/20 rounded-full overflow-hidden mb-4">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${Math.min(pct, 100)}%`,
                background:
                  pct >= 75
                    ? "rgba(255,255,255,0.85)"
                    : "rgba(248,113,113,0.85)",
              }}
            />
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-2">
            <SummaryStat
              label="Total"
              value={summary.totalDays}
              colorClass="text-primary-foreground"
            />
            <SummaryStat
              label="Present"
              value={summary.present}
              colorClass="text-emerald-200"
            />
            <SummaryStat
              label="Absent"
              value={summary.absent}
              colorClass="text-red-200"
            />
            <SummaryStat
              label="Leave"
              value={summary.leave}
              colorClass="text-amber-200"
            />
          </div>
        </div>

        {/* ── Warning banner if below 75% ── */}
        {pct < 75 && (
          <div
            data-ocid="attendance.warning"
            className="bg-destructive/10 border border-destructive/30 rounded-2xl px-4 py-3 flex items-start gap-2"
          >
            <span className="text-lg leading-none">⚠</span>
            <p className="text-sm font-medium text-destructive">
              Attendance is below the 75% minimum requirement. Please attend
              classes regularly to avoid academic penalties.
            </p>
          </div>
        )}

        {/* ── Month navigator ── */}
        <div
          data-ocid="attendance.month_nav"
          className="flex items-center justify-between bg-card rounded-2xl shadow-sm border border-border px-4 py-3"
        >
          <button
            type="button"
            data-ocid="attendance.month_prev"
            onClick={goToPrev}
            disabled={!canPrev}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-smooth disabled:opacity-30 hover:bg-muted disabled:cursor-not-allowed"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>

          <div className="text-center">
            <p className="text-base font-bold font-display text-foreground">
              {MONTH_NAMES[selectedMonth - 1]} {selectedYear}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {monthRecords.length} record{monthRecords.length !== 1 ? "s" : ""}{" "}
              this month
            </p>
          </div>

          <button
            type="button"
            data-ocid="attendance.month_next"
            onClick={goToNext}
            disabled={!canNext}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-smooth disabled:opacity-30 hover:bg-muted disabled:cursor-not-allowed"
            aria-label="Next month"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* ── Status filter tabs ── */}
        <div className="bg-card rounded-2xl border border-border px-4 py-3">
          <FilterTabs
            active={activeFilter}
            onChange={setActiveFilter}
            counts={counts}
          />
        </div>

        {/* ── Record list ── */}
        <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
          {filteredRecords.length > 0 ? (
            <ul data-ocid="attendance.list">
              {filteredRecords.map((record, i) => (
                <RecordRow
                  key={`${record.date}-${record.subject}`}
                  record={record}
                  index={i + 1}
                />
              ))}
            </ul>
          ) : (
            <div
              data-ocid="attendance.empty_state"
              className="flex flex-col items-center justify-center py-14 px-6 text-center gap-3"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                <CalendarDays className="w-7 h-7 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  No {activeFilter !== "All" ? activeFilter.toLowerCase() : ""}{" "}
                  records
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {activeFilter !== "All"
                    ? `No ${activeFilter.toLowerCase()} entries for ${MONTH_NAMES[selectedMonth - 1]}.`
                    : `No attendance records found for ${MONTH_NAMES[selectedMonth - 1]}.`}
                </p>
              </div>
              {activeFilter !== "All" && (
                <button
                  type="button"
                  onClick={() => setActiveFilter("All")}
                  className="text-xs font-semibold text-primary hover:underline mt-1"
                >
                  Show all records
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
