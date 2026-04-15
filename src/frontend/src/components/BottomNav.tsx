import { Link } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  CreditCard,
  FileText,
  LayoutDashboard,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/attendance", label: "Attendance", icon: BarChart3 },
  { to: "/fees", label: "Fees", icon: CreditCard },
  { to: "/assignments", label: "Assignments", icon: BookOpen },
  { to: "/results", label: "Exam Results", icon: FileText },
] as const;

export function BottomNav() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            data-ocid={`bottom_nav.${label.toLowerCase().replace(/\s+/g, "_")}.link`}
            className="flex flex-col items-center gap-0.5 py-2 px-3 min-w-0 flex-1 group"
            activeProps={{
              className:
                "flex flex-col items-center gap-0.5 py-2 px-3 min-w-0 flex-1 group text-primary",
            }}
            inactiveProps={{
              className:
                "flex flex-col items-center gap-0.5 py-2 px-3 min-w-0 flex-1 group text-muted-foreground",
            }}
          >
            {({ isActive }) => (
              <>
                <span
                  className={`flex items-center justify-center w-9 h-9 rounded-2xl transition-smooth ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground group-hover:text-foreground"
                  }`}
                >
                  <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                </span>
                <span
                  className={`text-[10px] font-semibold leading-tight truncate max-w-full ${
                    isActive ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              </>
            )}
          </Link>
        ))}
      </div>
    </nav>
  );
}
