import { Button } from "@/components/ui/button";
import { useRouter } from "@tanstack/react-router";
import { BookOpen, GraduationCap, Shield } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../hooks/useAuth";

export default function LoginPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, router]);

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-between px-6 py-10">
      {/* Top brand */}
      <div className="flex flex-col items-center gap-3 mt-8">
        <div className="flex items-center justify-center w-20 h-20 rounded-3xl bg-primary shadow-md">
          <GraduationCap size={40} className="text-primary-foreground" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold font-display text-foreground">
            Student ERP
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Your academic companion
          </p>
        </div>
      </div>

      {/* Feature pills */}
      <div className="flex flex-col gap-3 w-full max-w-xs">
        {[
          {
            icon: BookOpen,
            label: "Attendance & Assignments",
            colorClass: "text-primary bg-primary/10",
          },
          {
            icon: Shield,
            label: "Secure Internet Identity Login",
            colorClass:
              "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400",
          },
          {
            icon: GraduationCap,
            label: "Results, Fees & More",
            colorClass:
              "text-amber-600 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400",
          },
        ].map(({ icon: Icon, label, colorClass }) => (
          <div
            key={label}
            className="flex items-center gap-3 bg-card rounded-2xl px-4 py-3 shadow-sm border border-border"
          >
            <span
              className={`flex items-center justify-center w-9 h-9 rounded-xl ${colorClass}`}
            >
              <Icon size={18} />
            </span>
            <span className="text-sm font-medium text-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* Login CTA */}
      <div className="flex flex-col items-center gap-4 w-full max-w-xs mb-4">
        <Button
          onClick={login}
          disabled={isInitializing || isLoggingIn}
          data-ocid="login.submit_button"
          className="w-full h-12 rounded-2xl text-base font-semibold shadow-md transition-smooth"
          size="lg"
        >
          {isInitializing
            ? "Loading…"
            : isLoggingIn
              ? "Connecting…"
              : "Login with Internet Identity"}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          Secured by Internet Computer. No passwords needed.
        </p>
      </div>
    </div>
  );
}
