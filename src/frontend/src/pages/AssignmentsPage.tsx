import { Link } from "@tanstack/react-router";
import { AlertCircle, BookOpen, ChevronRight, Search } from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { useAssignments } from "../hooks/useBackend";
import type { AssignmentStatus } from "../types";

type FilterTab = "All" | "Pending" | "Submitted";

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

const TABS: FilterTab[] = ["All", "Pending", "Submitted"];

export default function AssignmentsPage() {
  const assignments = useAssignments();
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const filtered = assignments.filter((a) => {
    const matchesTab = activeTab === "All" || a.status === activeTab;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.subject.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  const pendingCount = assignments.filter((a) => a.status === "Pending").length;
  const submittedCount = assignments.filter(
    (a) => a.status === "Submitted",
  ).length;

  return (
    <Layout title="Assignments">
      <div className="px-4 pt-4 pb-6 space-y-4" data-ocid="assignments.page">
        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl px-4 py-3 text-center border border-amber-200 dark:border-amber-800/40">
            <p className="text-2xl font-bold font-display text-amber-600 dark:text-amber-400">
              {pendingCount}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Pending</p>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl px-4 py-3 text-center border border-emerald-200 dark:border-emerald-800/40">
            <p className="text-2xl font-bold font-display text-emerald-600 dark:text-emerald-400">
              {submittedCount}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Submitted</p>
          </div>
        </div>

        {/* Search input */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search by title or subject…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            data-ocid="assignments.search_input"
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-card border border-input rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/40 transition-smooth"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1.5 bg-muted/50 p-1 rounded-xl" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              data-ocid={`assignments.filter.${tab.toLowerCase()}_tab`}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-smooth ${
                activeTab === tab
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Assignment list */}
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-14 text-center bg-card rounded-2xl border border-border shadow-sm"
            data-ocid="assignments.empty_state"
          >
            <BookOpen size={36} className="text-muted-foreground mb-3" />
            <p className="text-sm font-semibold text-foreground">
              No assignments found
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Try a different filter or search term.
            </p>
          </div>
        ) : (
          <div
            className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden"
            data-ocid="assignments.list"
          >
            <ul>
              {filtered.map((assignment, i) => {
                const overdue = isOverdue(
                  assignment.dueDate,
                  assignment.status,
                );
                return (
                  <li
                    key={assignment.id}
                    data-ocid={`assignments.item.${i + 1}`}
                    className="border-b border-border last:border-0"
                  >
                    <Link
                      to="/assignments/$id"
                      params={{ id: String(assignment.id) }}
                      data-ocid={`assignments.detail_link.${i + 1}`}
                      className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted/30 active:bg-muted/50 transition-smooth"
                    >
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full shrink-0">
                            {assignment.subject}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-foreground truncate leading-snug">
                          {assignment.title}
                        </p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          {overdue && (
                            <AlertCircle
                              size={11}
                              className="text-red-500 shrink-0"
                            />
                          )}
                          <p
                            className={`text-xs ${overdue ? "text-red-500 font-medium" : "text-muted-foreground"}`}
                          >
                            Due: {assignment.dueDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <StatusBadge
                          status={assignment.status}
                          overdue={overdue}
                        />
                        <ChevronRight
                          size={14}
                          className="text-muted-foreground"
                        />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </Layout>
  );
}
