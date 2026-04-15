import { u as useRouter, r as reactExports, j as jsxRuntimeExports } from "./index-DKv-jy6g.js";
import { c as createLucideIcon, u as useAuth, G as GraduationCap, B as BookOpen, a as Button } from "./useAuth-De_HoJZa.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
function LoginPage() {
  const { isAuthenticated, isInitializing, isLoggingIn, login } = useAuth();
  const router = useRouter();
  reactExports.useEffect(() => {
    if (isAuthenticated) {
      router.navigate({ to: "/dashboard" });
    }
  }, [isAuthenticated, router]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex flex-col items-center justify-between px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 mt-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center w-20 h-20 rounded-3xl bg-primary shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GraduationCap, { size: 40, className: "text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Student ERP" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Your academic companion" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3 w-full max-w-xs", children: [
      {
        icon: BookOpen,
        label: "Attendance & Assignments",
        colorClass: "text-primary bg-primary/10"
      },
      {
        icon: Shield,
        label: "Secure Internet Identity Login",
        colorClass: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400"
      },
      {
        icon: GraduationCap,
        label: "Results, Fees & More",
        colorClass: "text-amber-600 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400"
      }
    ].map(({ icon: Icon, label, colorClass }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 bg-card rounded-2xl px-4 py-3 shadow-sm border border-border",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `flex items-center justify-center w-9 h-9 rounded-xl ${colorClass}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: label })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-4 w-full max-w-xs mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: login,
          disabled: isInitializing || isLoggingIn,
          "data-ocid": "login.submit_button",
          className: "w-full h-12 rounded-2xl text-base font-semibold shadow-md transition-smooth",
          size: "lg",
          children: isInitializing ? "Loading…" : isLoggingIn ? "Connecting…" : "Login with Internet Identity"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Secured by Internet Computer. No passwords needed." })
    ] })
  ] });
}
export {
  LoginPage as default
};
