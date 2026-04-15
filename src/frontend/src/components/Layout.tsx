import { Button } from "@/components/ui/button";
import { GraduationCap, LogOut } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useStudentProfile } from "../hooks/useBackend";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
}

export function Layout({ children, title }: LayoutProps) {
  const { logout } = useAuth();
  const profile = useStudentProfile();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 py-3 max-w-md mx-auto w-full">
          <div className="flex items-center gap-2 min-w-0">
            <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-primary/10 shrink-0">
              <GraduationCap size={18} className="text-primary" />
            </div>
            <div className="min-w-0">
              {title ? (
                <h1 className="text-sm font-semibold text-foreground font-display truncate">
                  {title}
                </h1>
              ) : (
                <h1 className="text-sm font-semibold text-foreground font-display truncate">
                  Student ERP
                </h1>
              )}
              <p className="text-xs text-muted-foreground truncate">
                {profile.name}
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            data-ocid="header.logout_button"
            className="text-muted-foreground hover:text-foreground shrink-0 -mr-1"
            aria-label="Logout"
          >
            <LogOut size={16} />
          </Button>
        </div>
      </header>

      {/* Main content — padded for bottom nav */}
      <main className="flex-1 overflow-y-auto pb-24 max-w-md mx-auto w-full">
        {children}
      </main>

      <BottomNav />
    </div>
  );
}
