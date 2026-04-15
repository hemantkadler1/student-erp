import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock,
  IndianRupee,
  Receipt,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { useFees, useFeesSummary } from "../hooks/useBackend";
import type { FeeInstallment, FeeStatus } from "../types";

type FilterTab = "All" | FeeStatus;

const FILTER_TABS: FilterTab[] = ["All", "Paid", "Pending", "Overdue"];

function formatAmount(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function StatusBadge({ status }: { status: FeeStatus }) {
  const map: Record<FeeStatus, string> = {
    Paid: "status-badge status-paid",
    Pending: "status-badge status-pending",
    Overdue: "status-badge status-overdue",
  };
  const icons: Record<FeeStatus, React.ReactNode> = {
    Paid: <CheckCircle2 className="w-3 h-3 mr-1" />,
    Pending: <Clock className="w-3 h-3 mr-1" />,
    Overdue: <AlertCircle className="w-3 h-3 mr-1" />,
  };
  return (
    <span className={map[status]}>
      {icons[status]}
      {status}
    </span>
  );
}

function FeeCard({ fee, index }: { fee: FeeInstallment; index: number }) {
  const borderColor =
    fee.status === "Paid"
      ? "border-l-[oklch(0.6_0.18_150)]"
      : fee.status === "Overdue"
        ? "border-l-destructive"
        : "border-l-[oklch(0.72_0.15_85)]";

  return (
    <div
      data-ocid={`fees.item.${index}`}
      className={`bg-card rounded-2xl shadow-sm border border-border border-l-4 ${borderColor} p-4 flex items-start justify-between gap-3 transition-smooth hover:shadow-md`}
    >
      <div className="flex items-start gap-3 min-w-0 flex-1">
        <div className="shrink-0 mt-0.5 w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
          <Receipt className="w-4 h-4 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground font-display leading-tight">
            {fee.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 mt-1">
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <CalendarDays className="w-3 h-3" />
              Due {formatDate(fee.dueDate)}
            </span>
            {fee.paidDate && (
              <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle2 className="w-3 h-3" />
                Paid {formatDate(fee.paidDate)}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1.5 shrink-0">
        <p className="text-base font-bold text-foreground font-display">
          {formatAmount(fee.amount)}
        </p>
        <StatusBadge status={fee.status} />
      </div>
    </div>
  );
}

function EmptyState({ filter }: { filter: FilterTab }) {
  return (
    <div
      data-ocid="fees.empty_state"
      className="flex flex-col items-center justify-center py-12 px-4 text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-3">
        <IndianRupee className="w-6 h-6 text-muted-foreground" />
      </div>
      <p className="text-sm font-semibold text-foreground font-display">
        No {filter === "All" ? "" : filter.toLowerCase()} fees
      </p>
      <p className="text-xs text-muted-foreground mt-1">
        {filter === "Paid"
          ? "You haven't paid any fees yet."
          : filter === "Pending"
            ? "No pending fees — you're all caught up!"
            : filter === "Overdue"
              ? "No overdue fees. Great job staying on track!"
              : "No fee records found."}
      </p>
    </div>
  );
}

export default function FeesPage() {
  const summary = useFeesSummary();
  const fees = useFees();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");

  const paidPct = Math.round((summary.paidAmount / summary.totalAmount) * 100);

  const filteredFees =
    activeFilter === "All"
      ? fees
      : fees.filter((f) => f.status === activeFilter);

  const overdueCount = fees.filter((f) => f.status === "Overdue").length;

  return (
    <Layout title="Fees">
      <div
        className="px-4 pt-4 pb-8 space-y-4 max-w-lg mx-auto"
        data-ocid="fees.page"
      >
        {/* Hero Summary Card */}
        <div
          className="rounded-2xl shadow-md overflow-hidden"
          style={{ background: "oklch(0.45 0.2 265)" }}
        >
          <div className="px-5 pt-5 pb-4">
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "oklch(0.85 0.08 265)" }}
            >
              Academic Year 2025–26
            </p>
            <div className="flex items-end justify-between mt-1">
              <div>
                <p className="text-3xl font-bold font-display text-white">
                  {formatAmount(summary.totalAmount)}
                </p>
                <p
                  className="text-sm mt-0.5"
                  style={{ color: "oklch(0.82 0.08 265)" }}
                >
                  Total Annual Fees
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold font-display text-white">
                  {paidPct}%
                </p>
                <p
                  className="text-xs"
                  style={{ color: "oklch(0.82 0.08 265)" }}
                >
                  paid
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div
              className="mt-4 h-2.5 rounded-full overflow-hidden"
              style={{ background: "oklch(0.35 0.15 265)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${paidPct}%`,
                  background: "oklch(0.75 0.18 150)",
                }}
              />
            </div>
          </div>

          {/* Summary Stats Row */}
          <div
            className="grid grid-cols-2 divide-x"
            style={{
              background: "oklch(0.38 0.18 265)",
              borderColor: "oklch(0.32 0.16 265)",
            }}
          >
            <div className="py-3 text-center">
              <p
                className="text-base font-bold font-display"
                style={{ color: "oklch(0.75 0.18 150)" }}
              >
                {formatAmount(summary.paidAmount)}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.75 0.06 265)" }}
              >
                Paid
              </p>
            </div>
            <div className="py-3 text-center">
              <p
                className="text-base font-bold font-display"
                style={{ color: "oklch(0.75 0.15 85)" }}
              >
                {formatAmount(summary.pendingAmount)}
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "oklch(0.75 0.06 265)" }}
              >
                Pending
              </p>
            </div>
          </div>
        </div>

        {/* Overdue Alert */}
        {overdueCount > 0 && (
          <div className="flex items-start gap-3 bg-destructive/10 border border-destructive/20 rounded-2xl px-4 py-3">
            <AlertCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
            <p className="text-sm font-medium text-destructive">
              {overdueCount === 1
                ? "You have 1 overdue fee. Please clear it to avoid penalties."
                : `You have ${overdueCount} overdue fees. Please clear them to avoid penalties.`}
            </p>
          </div>
        )}

        {/* Filter Tabs */}
        <div
          className="flex gap-1.5 bg-muted/60 rounded-2xl p-1"
          data-ocid="fees.filter.tab"
          role="tablist"
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab === "All"
                ? fees.length
                : fees.filter((f) => f.status === tab).length;
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={isActive}
                data-ocid={`fees.tab.${tab.toLowerCase()}`}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl transition-smooth ${
                  isActive
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
                <span
                  className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? tab === "Paid"
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                        : tab === "Overdue"
                          ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300"
                          : tab === "Pending"
                            ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                            : "bg-primary/10 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Fee List */}
        <div className="space-y-3" data-ocid="fees.list">
          {filteredFees.length === 0 ? (
            <div className="bg-card rounded-2xl border border-border">
              <EmptyState filter={activeFilter} />
            </div>
          ) : (
            filteredFees.map((fee, i) => (
              <FeeCard key={fee.id} fee={fee} index={i + 1} />
            ))
          )}
        </div>
      </div>
    </Layout>
  );
}
