import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "@tanstack/react-router";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Calendar,
  ClipboardList,
  FileText,
} from "lucide-react";
import { Layout } from "../components/Layout";
import { useAssignmentById } from "../hooks/useBackend";
import type { AssignmentStatus } from "../types";

function StatusBadge({
  status,
  overdue,
}: { status: AssignmentStatus; overdue?: boolean }) {
  if (overdue) {
    return <span className="status-badge status-overdue">Overdue</span>;
  }
  return (
    <span
      className={`status-badge ${status === "Submitted" ? "status-paid" : "status-pending"}`}
    >
      {status}
    </span>
  );
}

function isOverdue(dueDate: string, status: AssignmentStatus): boolean {
  return status === "Pending" && new Date(dueDate) < new Date();
}

export default function AssignmentDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const router = useRouter();
  const assignment = useAssignmentById(Number(id));

  if (!assignment) {
    return (
      <Layout title="Assignment">
        <div
          className="flex flex-col items-center justify-center min-h-64 px-4 text-center"
          data-ocid="assignment_detail.empty_state"
        >
          <BookOpen size={40} className="text-muted-foreground mb-3" />
          <p className="text-foreground font-semibold">Assignment not found</p>
          <p className="text-xs text-muted-foreground mt-1 mb-4">
            This assignment may have been removed or the link is incorrect.
          </p>
          <Button
            variant="ghost"
            onClick={() => router.navigate({ to: "/assignments" })}
            data-ocid="assignment_detail.back_button"
          >
            <ArrowLeft size={15} className="mr-1.5" />
            Back to Assignments
          </Button>
        </div>
      </Layout>
    );
  }

  const overdue = isOverdue(assignment.dueDate, assignment.status);

  return (
    <Layout title="Assignment Detail">
      <div
        className="px-4 pt-4 pb-6 space-y-4"
        data-ocid="assignment_detail.page"
      >
        {/* Back navigation */}
        <button
          type="button"
          onClick={() => router.navigate({ to: "/assignments" })}
          data-ocid="assignment_detail.back_button"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-smooth"
        >
          <ArrowLeft size={16} />
          <span>Back to Assignments</span>
        </button>

        {/* Header card */}
        <div className="bg-card rounded-2xl shadow-md border border-border p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                {assignment.subject}
              </span>
              <h2 className="text-lg font-bold font-display text-foreground mt-2 leading-tight">
                {assignment.title}
              </h2>
            </div>
            <StatusBadge status={assignment.status} overdue={overdue} />
          </div>

          {/* Due date row */}
          <div
            className={`flex items-center gap-2 mt-3 text-xs ${overdue ? "text-red-500 font-medium" : "text-muted-foreground"}`}
          >
            <Calendar size={13} />
            <span>Due: {assignment.dueDate}</span>
            {overdue && (
              <>
                <AlertCircle size={12} className="ml-1" />
                <span>Past due</span>
              </>
            )}
          </div>
        </div>

        {/* Overdue alert banner */}
        {overdue && (
          <div className="flex items-start gap-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-2xl px-4 py-3">
            <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-700 dark:text-red-400">
                Assignment Overdue
              </p>
              <p className="text-xs text-red-600 dark:text-red-300 mt-0.5">
                The due date has passed. Contact your teacher to discuss
                submission options.
              </p>
            </div>
          </div>
        )}

        {/* Description */}
        <div className="bg-card rounded-2xl shadow-sm border border-border p-4">
          <div className="flex items-center gap-2 mb-2.5">
            <FileText size={14} className="text-primary" />
            <h3 className="text-sm font-semibold text-foreground font-display">
              Description
            </h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {assignment.description}
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-muted/40 rounded-2xl border border-border p-4">
          <div className="flex items-center gap-2 mb-2.5">
            <ClipboardList size={14} className="text-primary" />
            <h3 className="text-sm font-semibold text-foreground font-display">
              Instructions
            </h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {assignment.instructions}
          </p>
        </div>

        {/* Submitted confirmation */}
        {assignment.status === "Submitted" && (
          <div className="flex items-center gap-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl px-4 py-3">
            <span className="text-emerald-500 text-lg">✓</span>
            <div>
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Submitted
              </p>
              <p className="text-xs text-emerald-600 dark:text-emerald-300 mt-0.5">
                Your submission has been recorded successfully.
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
