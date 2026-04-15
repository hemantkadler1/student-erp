import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "@tanstack/react-router";
import {
  ArrowLeft,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  FileText,
  Hash,
  XCircle,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { useExamResultById } from "../hooks/useBackend";

function GradeBadge({ grade }: { grade: string }) {
  const base =
    "inline-flex items-center px-3 py-1 rounded-full text-sm font-bold";
  const tier = grade.startsWith("A")
    ? `${base} bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300`
    : grade.startsWith("B")
      ? `${base} bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300`
      : grade.startsWith("C")
        ? `${base} bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300`
        : `${base} bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300`;
  return <span className={tier}>{grade}</span>;
}

function pctColor(pct: number) {
  if (pct >= 80) return "bg-emerald-500";
  if (pct >= 60) return "bg-indigo-500";
  if (pct >= 40) return "bg-amber-500";
  return "bg-red-500";
}

function gradientFromGrade(grade: string): string {
  if (grade.startsWith("A"))
    return "linear-gradient(135deg, oklch(0.52 0.17 160), oklch(0.42 0.15 145))";
  if (grade.startsWith("B"))
    return "linear-gradient(135deg, oklch(0.45 0.2 265), oklch(0.55 0.18 240))";
  if (grade.startsWith("C"))
    return "linear-gradient(135deg, oklch(0.72 0.15 85), oklch(0.62 0.14 70))";
  return "linear-gradient(135deg, oklch(0.55 0.22 25), oklch(0.45 0.2 20))";
}

export default function ResultDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const router = useRouter();
  const result = useExamResultById(Number(id));

  if (!result) {
    return (
      <Layout title="Result">
        <div
          className="flex flex-col items-center justify-center min-h-64 px-4 text-center pt-12"
          data-ocid="result_detail.empty_state"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-3">
            <FileText size={28} className="text-muted-foreground" />
          </div>
          <p className="text-foreground font-semibold">Result not found</p>
          <p className="text-sm text-muted-foreground mt-1">
            The result you're looking for doesn't exist.
          </p>
          <Button
            variant="ghost"
            onClick={() => router.navigate({ to: "/results" })}
            data-ocid="result_detail.back_button"
            className="mt-4"
          >
            <ArrowLeft size={16} className="mr-1.5" />
            Back to Results
          </Button>
        </div>
      </Layout>
    );
  }

  const pct = Math.round((result.marksObtained / result.totalMarks) * 100);
  const passed = result.marksObtained >= result.passingMarks;

  // SVG circular progress
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  const detailRows: { icon: React.ReactNode; label: string; value: string }[] =
    [
      {
        icon: <FileText size={14} />,
        label: "Exam Name",
        value: result.examName,
      },
      { icon: <Hash size={14} />, label: "Term", value: result.term },
      { icon: <Calendar size={14} />, label: "Date", value: result.date },
      { icon: <BookOpen size={14} />, label: "Subject", value: result.subject },
      {
        icon: <Award size={14} />,
        label: "Marks Obtained",
        value: `${result.marksObtained} / ${result.totalMarks}`,
      },
      {
        icon: <Award size={14} />,
        label: "Passing Marks",
        value: String(result.passingMarks),
      },
    ];

  return (
    <Layout title="Result Detail">
      <div className="px-4 pt-4 pb-8 space-y-4" data-ocid="result_detail.page">
        {/* Back button */}
        <button
          type="button"
          onClick={() => router.navigate({ to: "/results" })}
          data-ocid="result_detail.back_button"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
        >
          <ArrowLeft size={16} />
          <span>Back to Results</span>
        </button>

        {/* Score hero card */}
        <div
          className="rounded-2xl shadow-md p-5 text-white relative overflow-hidden"
          style={{ background: gradientFromGrade(result.grade) }}
          data-ocid="result_detail.score_card"
        >
          {/* Decorative circles */}
          <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
          <div className="absolute -right-2 bottom-4 w-20 h-20 rounded-full bg-white/5 pointer-events-none" />

          <div className="flex items-center gap-5">
            {/* Circular progress */}
            <div className="relative shrink-0 w-24 h-24">
              <svg
                width="96"
                height="96"
                className="-rotate-90"
                aria-label={`Score: ${pct}%`}
                role="img"
              >
                <title>{`Score: ${pct}%`}</title>
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                />
                <circle
                  cx="48"
                  cy="48"
                  r={radius}
                  fill="none"
                  stroke="rgba(255,255,255,0.85)"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold font-display leading-none">
                  {pct}%
                </span>
                <span className="text-[10px] opacity-70 mt-0.5">score</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs opacity-70 font-medium">
                {result.examName}
              </p>
              <p className="text-xl font-bold font-display truncate mt-0.5">
                {result.subject}
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-3xl font-bold font-display">
                  {result.grade}
                </span>
              </div>
              <p className="text-sm opacity-80 mt-1">
                {result.marksObtained} / {result.totalMarks} marks
              </p>
            </div>
          </div>

          {/* Pass / Fail banner */}
          <div
            className={`mt-4 flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-semibold ${
              passed ? "bg-white/15" : "bg-white/10"
            }`}
            data-ocid={
              passed ? "result_detail.pass_badge" : "result_detail.fail_badge"
            }
          >
            {passed ? (
              <>
                <CheckCircle2 size={16} className="shrink-0" />
                <span>Passed — great work!</span>
              </>
            ) : (
              <>
                <XCircle size={16} className="shrink-0" />
                <span>Not passed — keep practising</span>
              </>
            )}
          </div>
        </div>

        {/* Exam Details */}
        <div
          className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden"
          data-ocid="result_detail.details_card"
        >
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <h3 className="text-sm font-semibold text-foreground font-display">
              Exam Details
            </h3>
          </div>

          {detailRows.map(({ icon, label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between px-4 py-3.5 border-b border-border last:border-0"
            >
              <div className="flex items-center gap-2 text-muted-foreground">
                {icon}
                <span className="text-sm">{label}</span>
              </div>
              <span className="text-sm font-semibold text-foreground">
                {value}
              </span>
            </div>
          ))}

          {/* Grade row with badge */}
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-border">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Award size={14} />
              <span className="text-sm">Grade</span>
            </div>
            <GradeBadge grade={result.grade} />
          </div>

          {/* Status row */}
          <div className="flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-2 text-muted-foreground">
              {passed ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
              <span className="text-sm">Status</span>
            </div>
            <span
              className={`text-sm font-semibold ${
                passed
                  ? "text-emerald-600 dark:text-emerald-400"
                  : "text-red-600 dark:text-red-400"
              }`}
            >
              {passed ? "Passed ✓" : "Failed ✗"}
            </span>
          </div>
        </div>

        {/* Score breakdown bar */}
        <div
          className="bg-card rounded-2xl shadow-sm border border-border p-4"
          data-ocid="result_detail.score_breakdown"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-foreground font-display">
              Score Breakdown
            </span>
            <span className="text-xs text-muted-foreground">
              {pct}% overall
            </span>
          </div>
          <div className="h-3 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${pctColor(pct)}`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>0</span>
            <span className="text-amber-600 dark:text-amber-400">
              Pass: {result.passingMarks}
            </span>
            <span>{result.totalMarks}</span>
          </div>
        </div>

        {/* Remarks */}
        {result.remarks && (
          <div
            className="bg-muted/40 rounded-2xl border border-border p-4"
            data-ocid="result_detail.remarks_card"
          >
            <h3 className="text-sm font-semibold text-foreground mb-2 font-display">
              Teacher's Remarks
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {result.remarks}
            </p>
          </div>
        )}
      </div>
    </Layout>
  );
}
