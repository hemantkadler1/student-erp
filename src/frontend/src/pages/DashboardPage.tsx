import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  Calendar,
  CreditCard,
  FileText,
  GraduationCap,
} from "lucide-react";
import { Layout } from "../components/Layout";
import {
  useAssignments,
  useAttendance,
  useAttendanceSummary,
  useExamSummary,
  useFeesSummary,
  useStudentProfile,
} from "../hooks/useBackend";
import type { AttendanceStatus } from "../types";

// ─── Status Badge ────────────────────────────────────────────────────────────
function AttendanceBadge({ status }: { status: AttendanceStatus }) {
  const map: Record<AttendanceStatus, string> = {
    Present: "status-badge status-present",
    Absent: "status-badge status-absent",
    Leave: "status-badge status-pending",
  };
  return <span className={map[status]}>{status}</span>;
}

// ─── Summary Card ─────────────────────────────────────────────────────────────
interface SummaryCardProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
  gradient: string;
  ocid: string;
}

function SummaryCard({
  to,
  icon,
  label,
  value,
  sub,
  gradient,
  ocid,
}: SummaryCardProps) {
  return (
    <Link
      to={to}
      data-ocid={ocid}
      className={`${gradient} rounded-2xl shadow-md p-4 flex flex-col gap-1 transition-smooth active:scale-95`}
    >
      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 text-white mb-1">
        {icon}
      </span>
      <span className="text-xs font-medium text-white/80">{label}</span>
      <span className="text-2xl font-bold font-display text-white leading-tight">
        {value}
      </span>
      <span className="text-xs text-white/70">{sub}</span>
    </Link>
  );
}

// ─── Quick Link ───────────────────────────────────────────────────────────────
interface QuickLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  ocid: string;
  color: string;
}

function QuickLink({ to, icon, label, ocid, color }: QuickLinkProps) {
  return (
    <Link
      to={to}
      data-ocid={ocid}
      className="flex flex-col items-center gap-1.5 transition-smooth active:scale-95"
    >
      <span
        className={`flex items-center justify-center w-12 h-12 rounded-2xl shadow-sm ${color}`}
      >
        {icon}
      </span>
      <span className="text-xs font-medium text-muted-foreground text-center leading-tight">
        {label}
      </span>
    </Link>
  );
}

// ─── Dashboard Page ───────────────────────────────────────────────────────────
export default function DashboardPage() {
  const profile = useStudentProfile();
  const attendance = useAttendanceSummary();
  const recentAttendance = useAttendance();
  const fees = useFeesSummary();
  const assignments = useAssignments();
  const examSummary = useExamSummary();

  // Last 5 attendance records
  const last5Attendance = recentAttendance.slice(0, 5);

  // Next 3 pending assignments, sorted by dueDate ascending
  const pendingAssignments = assignments
    .filter((a) => a.status === "Pending")
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 3);

  const pendingCount = assignments.filter((a) => a.status === "Pending").length;

  // Format date: "2026-04-18" → "Apr 18"
  function formatDate(iso: string) {
    const d = new Date(iso);
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  // Days until due
  function daysUntil(iso: string) {
    const diff = new Date(iso).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return "Overdue";
    if (days === 0) return "Due today";
    if (days === 1) return "Due tomorrow";
    return `${days}d left`;
  }

  // Subject color dot
  function subjectColor(subject: string) {
    const colors: Record<string, string> = {
      Mathematics: "bg-primary",
      Physics: "bg-[oklch(0.55_0.16_190)]",
      Chemistry: "bg-[oklch(0.6_0.18_150)]",
      English: "bg-[oklch(0.62_0.15_40)]",
      History: "bg-[oklch(0.65_0.15_60)]",
      Biology: "bg-[oklch(0.58_0.17_130)]",
      "Computer Science": "bg-accent",
    };
    return colors[subject] ?? "bg-muted-foreground";
  }

  return (
    <Layout title="Dashboard">
      <div className="px-4 pt-4 pb-8 space-y-5">
        {/* ── Profile Header ── */}
        <div
          className="relative overflow-hidden bg-primary rounded-2xl shadow-md px-5 py-5"
          data-ocid="dashboard.profile.card"
        >
          {/* decorative circles */}
          <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
          <div className="absolute top-8 -right-2 w-14 h-14 rounded-full bg-white/10" />

          <div className="relative flex items-center gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white/20 text-2xl font-bold text-white font-display shrink-0">
              {profile.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-xs text-white/70 font-medium">Welcome back,</p>
              <h2 className="text-xl font-bold font-display text-white truncate">
                {profile.name}
              </h2>
              <p className="text-xs text-white/80 mt-0.5">
                {profile.className} · Section {profile.section} · Roll{" "}
                {profile.rollNumber}
              </p>
            </div>
          </div>
        </div>

        {/* ── 4 Summary Cards (2×2) ── */}
        <div className="grid grid-cols-2 gap-3">
          <SummaryCard
            to="/attendance"
            ocid="dashboard.attendance.card"
            gradient="bg-[oklch(0.6_0.18_150)]"
            icon={<BarChart3 size={20} />}
            label="Attendance"
            value={`${attendance.percentage.toFixed(0)}%`}
            sub={`${attendance.present} / ${attendance.totalDays} days`}
          />
          <SummaryCard
            to="/fees"
            ocid="dashboard.fees.card"
            gradient="bg-[oklch(0.72_0.15_85)]"
            icon={<CreditCard size={20} />}
            label="Pending Fees"
            value={`₹${(fees.pendingAmount / 1000).toFixed(0)}k`}
            sub={`₹${(fees.paidAmount / 1000).toFixed(0)}k paid of ₹${(fees.totalAmount / 1000).toFixed(0)}k`}
          />
          <SummaryCard
            to="/assignments"
            ocid="dashboard.assignments.card"
            gradient="bg-primary"
            icon={<BookOpen size={20} />}
            label="Assignments Due"
            value={`${pendingCount}`}
            sub="pending tasks"
          />
          <SummaryCard
            to="/results"
            ocid="dashboard.results.card"
            gradient="bg-[oklch(0.45_0.16_190)]"
            icon={<GraduationCap size={20} />}
            label="GPA"
            value={examSummary.gpa.toFixed(1)}
            sub={`${examSummary.passedExams}/${examSummary.totalExams} exams passed`}
          />
        </div>

        {/* ── Quick Links ── */}
        <div
          className="bg-card rounded-2xl shadow-md border border-border px-4 py-4"
          data-ocid="dashboard.quicklinks.section"
        >
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Quick Access
          </h3>
          <div className="grid grid-cols-4 gap-2">
            <QuickLink
              to="/attendance"
              ocid="dashboard.quicklink.attendance"
              icon={
                <BarChart3 size={22} className="text-[oklch(0.6_0.18_150)]" />
              }
              label="Attendance"
              color="bg-[oklch(0.6_0.18_150)]/10"
            />
            <QuickLink
              to="/fees"
              ocid="dashboard.quicklink.fees"
              icon={
                <CreditCard size={22} className="text-[oklch(0.72_0.15_85)]" />
              }
              label="Fees"
              color="bg-[oklch(0.72_0.15_85)]/10"
            />
            <QuickLink
              to="/assignments"
              ocid="dashboard.quicklink.assignments"
              icon={<BookOpen size={22} className="text-primary" />}
              label="Assignments"
              color="bg-primary/10"
            />
            <QuickLink
              to="/results"
              ocid="dashboard.quicklink.results"
              icon={
                <FileText size={22} className="text-[oklch(0.45_0.16_190)]" />
              }
              label="Results"
              color="bg-[oklch(0.45_0.16_190)]/10"
            />
          </div>
        </div>

        {/* ── Recent Attendance (last 5) ── */}
        <div
          className="bg-card rounded-2xl shadow-md border border-border overflow-hidden"
          data-ocid="dashboard.attendance.section"
        >
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-primary" />
              <h3 className="text-sm font-semibold text-foreground font-display">
                Recent Attendance
              </h3>
            </div>
            <Link
              to="/attendance"
              data-ocid="dashboard.attendance.view_all_link"
              className="text-xs font-medium text-primary transition-colors hover:text-primary/70"
            >
              View all
            </Link>
          </div>

          <div className="divide-y divide-border">
            {last5Attendance.map((record, idx) => (
              <div
                key={`${record.date}-${record.subject}`}
                className="flex items-center justify-between px-4 py-3"
                data-ocid={`dashboard.attendance.item.${idx + 1}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-2 h-2 rounded-full shrink-0 ${subjectColor(record.subject)}`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {record.subject}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(record.date)} · {record.dayOfWeek}
                    </p>
                  </div>
                </div>
                <AttendanceBadge status={record.status} />
              </div>
            ))}
          </div>
        </div>

        {/* ── Upcoming Assignments (3 pending) ── */}
        <div
          className="bg-card rounded-2xl shadow-md border border-border overflow-hidden"
          data-ocid="dashboard.assignments.section"
        >
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <div className="flex items-center gap-2">
              <BookOpen size={16} className="text-primary" />
              <h3 className="text-sm font-semibold text-foreground font-display">
                Upcoming Assignments
              </h3>
            </div>
            <Link
              to="/assignments"
              data-ocid="dashboard.assignments.view_all_link"
              className="text-xs font-medium text-primary transition-colors hover:text-primary/70"
            >
              View all
            </Link>
          </div>

          {pendingAssignments.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center px-4 py-8 text-center"
              data-ocid="dashboard.assignments.empty_state"
            >
              <BookOpen size={32} className="text-muted-foreground/40 mb-2" />
              <p className="text-sm text-muted-foreground">
                No pending assignments
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border">
              {pendingAssignments.map((a, idx) => (
                <Link
                  key={a.id}
                  to="/assignments/$id"
                  params={{ id: String(a.id) }}
                  data-ocid={`dashboard.assignments.item.${idx + 1}`}
                  className="flex items-start gap-3 px-4 py-3 transition-smooth hover:bg-muted/30 active:bg-muted/50"
                >
                  <span
                    className={`mt-1 w-2 h-2 rounded-full shrink-0 ${subjectColor(a.subject)}`}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {a.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {a.subject}
                    </p>
                  </div>
                  <div className="flex flex-col items-end shrink-0">
                    <span className="text-xs font-medium text-foreground">
                      {formatDate(a.dueDate)}
                    </span>
                    <span
                      className={`text-xs mt-0.5 ${
                        daysUntil(a.dueDate) === "Overdue"
                          ? "text-destructive"
                          : daysUntil(a.dueDate).includes("today") ||
                              daysUntil(a.dueDate).includes("tomorrow")
                            ? "text-warning"
                            : "text-muted-foreground"
                      }`}
                    >
                      {daysUntil(a.dueDate)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
