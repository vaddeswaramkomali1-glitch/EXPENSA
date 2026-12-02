
import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  LayoutDashboard,
  ReceiptText,
  Wallet,
  Sparkles,
  ChevronLeft,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
  PiggyBank,
  Trophy,
  Bell,
} from "lucide-react";

// Contexts and components
import {
  AuthProvider,
  useAuth,
} from "./context/AuthContext";

import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";

import ProtectedRoute from "./components/ProtectedRoute";
import LoadingScreen from "./components/LoadingScreen";

// Authentication pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import ResetPassword from "./pages/auth/ResetPassword";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";

// User pages
import UserDashboard from "./pages/user/UserDashboard";
import Transactions from "./pages/user/Transactions";
import FeaturePage from "./pages/user/FeaturePages";

// Global CSS
import "./App.css";

// Page titles
const pageTitles = {
  "/dashboard": [
    "Overview",
    "Your money, beautifully organized.",
  ],

  "/transactions": [
    "Transactions",
    "Every rupee, accounted for.",
  ],

  "/admin": [
    "Admin overview",
    "A clear view of your platform.",
  ],

  "/admin/users": [
    "User management",
    "Manage your EXPENSA community.",
  ],

  "/budgets": [
    "Budget Studio",
    "Give every rupee a purpose.",
  ],

  "/savings": [
    "Savings Garden",
    "Grow your financial dreams.",
  ],

  "/reports": [
    "Financial Reports",
    "Understand your money story.",
  ],

  "/achievements": [
    "Achievements",
    "Celebrate your progress.",
  ],

  "/reminders": [
    "Reminders",
    "Remember the money moments that matter.",
  ],
};


// MAIN APPLICATION LAYOUT
function AppShell({ admin = false }) {
  const { user, profile, logout } = useAuth();

  const location = useLocation();
  const navigate = useNavigate();

  const reduceMotion = useReducedMotion();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);


  // Sidebar navigation
  const links = admin
    ? [
        {
          label: "Overview",
          path: "/admin",
          icon: LayoutDashboard,
        },
        {
          label: "Users",
          path: "/admin/users",
          icon: ShieldCheck,
        },
      ]
    : [
        {
          label: "Overview",
          path: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          label: "Transactions",
          path: "/transactions",
          icon: ReceiptText,
        },
        {
          label: "Budgets",
          path: "/budgets",
          icon: Wallet,
        },
        {
          label: "Savings Goals",
          path: "/savings",
          icon: PiggyBank,
        },
        {
          label: "Reports",
          path: "/reports",
          icon: ArrowUpRight,
        },
        {
          label: "Achievements",
          path: "/achievements",
          icon: Trophy,
        },
        {
          label: "Reminders",
          path: "/reminders",
          icon: Bell,
        },
      ];


  const [title, subtitle] =
    pageTitles[location.pathname] || [
      "EXPENSA",
      "Your personal finance space",
    ];


  const name =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split("@")[0] ||
    "Your account";


  // Logout
  
async function handleLogout() {
  if (loggingOut) return;

  setLoggingOut(true);

  try {
    await logout();
    navigate("/login", { replace: true });
  } catch (err) {
    console.error("Logout failed:", err);
  } finally {
    setLoggingOut(false);
  }
}



  // Back navigation
  function goBack() {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(admin ? "/admin" : "/dashboard");
    }
  }


  return (
    <div className="app-shell">

      {/* Mobile sidebar background */}
      {mobileOpen && (
        <button
          className="shell-scrim"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      )}


      {/* SIDEBAR */}
      <motion.aside
        className={`shell-sidebar ${
          collapsed ? "is-collapsed" : ""
        } ${mobileOpen ? "is-open" : ""}`}

        animate={{
          width: collapsed ? 88 : 252,
        }}

        transition={{
          duration: reduceMotion ? 0 : 0.28,
          ease: [0.22, 1, 0.36, 1],
        }}
      >

        {/* Brand */}
        <div className="brand-lockup">

          <div className="brand-mark">
            E
          </div>

          {!collapsed && (
            <div>
              <strong>EXPENSA</strong>
              <span>FINANCE, IN FOCUS</span>
            </div>
          )}

          <button
            className="mobile-close"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation"
          >
            <X size={19} />
          </button>

        </div>


        {/* Workspace */}
        {!collapsed && (
          <div className="workspace-chip">
            <span className="status-dot" />
            {admin ? "ADMIN WORKSPACE" : "PERSONAL WORKSPACE"}
          </div>
        )}


        <div className="nav-caption">
          {collapsed ? "•" : "WORKSPACE"}
        </div>


        {/* Navigation links */}
        <nav className="shell-nav">

          {links.map(({ label, path, icon: Icon }) => (

            <button
              key={path}

              className={`shell-nav-link ${
                location.pathname === path ? "active" : ""
              }`}

              onClick={() => {
                navigate(path);
                setMobileOpen(false);
              }}

              title={collapsed ? label : undefined}
            >

              <Icon size={19} />

              {!collapsed && (
                <span>{label}</span>
              )}

              {location.pathname === path && (
                <motion.i
                  layoutId="active-nav"
                  className="nav-active-pill"
                />
              )}

            </button>

          ))}

        </nav>


        {/* Sidebar bottom */}
        <div className="sidebar-bottom">

          {!collapsed && (
            <div className="sidebar-quote">
              <Sparkles size={17} />

              <p>
                Small steps today create a stronger financial tomorrow.
              </p>
            </div>
          )}


          {/* User information */}
          <div className="sidebar-user">

            <div className="user-avatar">
              {name.charAt(0).toUpperCase()}
            </div>

            {!collapsed && (
              <div className="user-meta">
                <strong>{name}</strong>

                <span>
                  {admin ? "Administrator" : "Personal account"}
                </span>
              </div>
            )}

          </div>


          {/* Logout */}
          <button
            className="shell-logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <LogOut size={17} />

            {!collapsed && (
              <span>
                {loggingOut ? "Signing out…" : "Sign out"}
              </span>
            )}
          </button>


          {/* Collapse sidebar */}
          <button
            className="collapse-control"
            onClick={() => setCollapsed((value) => !value)}
          >
            {collapsed ? "›" : "‹  Collapse sidebar"}
          </button>

        </div>

      </motion.aside>


      {/* MAIN CONTENT */}
      <div className="shell-main">

        {/* Topbar */}
        <header className="shell-topbar">

          <div className="topbar-heading">

            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={21} />
            </button>


            <button
              className="back-button"
              onClick={goBack}
              title="Go back"
            >
              <ChevronLeft size={18} />
              <span>Back</span>
            </button>


            <div className="topbar-title">
              <h1>{title}</h1>
              <p>{subtitle}</p>
            </div>

          </div>


          <div className="topbar-right">

            <span className="topbar-date">
              {new Intl.DateTimeFormat("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
              }).format(new Date())}
            </span>

            <div className="topbar-avatar">
              {name.charAt(0).toUpperCase()}
            </div>

          </div>

        </header>


        {/* Animated page transitions */}
        <AnimatePresence mode="wait" initial={false}>

          <motion.div
            key={location.pathname}
            className="route-stage"

            initial={
              reduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: 14,
                    filter: "blur(4px)",
                  }
            }

            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }}

            exit={
              reduceMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    y: -8,
                  }
            }

            transition={{
              duration: reduceMotion ? 0.12 : 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
          >

            <Outlet />

          </motion.div>

        </AnimatePresence>


        {/* Footer */}
        <footer className="shell-footer">
          <span>EXPENSA</span>
          <span>Make every rupee meaningful. ₹</span>
        </footer>

      </div>

    </div>
  );
}



// HOME REDIRECT
// HOME REDIRECT
function HomeRedirect() {
  return <Navigate to="/login" replace />;
}



// APPLICATION ROUTES
function AppRoutes() {
  const { isAuthenticated, isLoading, role } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }


  return (
    <Routes>

      {/* Authentication routes */}
      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />


      {/* USER ROUTES */}
      <Route
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            isLoading={isLoading}
            role={role}
            allowedRoles={["user", "admin"]}
          />
        }
      >

        <Route element={<AppShell />}>

          <Route
            path="/dashboard"
            element={<UserDashboard />}
          />

          <Route
            path="/transactions"
            element={<Transactions />}
          />

          <Route
            path="/budgets"
            element={<FeaturePage type="budgets" />}
          />

          <Route
            path="/savings"
            element={<FeaturePage type="savings" />}
          />

          <Route
            path="/reports"
            element={<FeaturePage type="reports" />}
          />

          <Route
            path="/achievements"
            element={<FeaturePage type="achievements" />}
          />

          <Route
            path="/reminders"
            element={<FeaturePage type="reminders" />}
          />

        </Route>

      </Route>


      {/* ADMIN ROUTES */}
      <Route
        element={
          <ProtectedRoute
            isAuthenticated={isAuthenticated}
            isLoading={isLoading}
            role={role}
            allowedRoles={["admin"]}
          />
        }
      >

        <Route element={<AppShell admin />}>

          <Route
            path="/admin"
            element={<AdminDashboard />}
          />

          <Route
            path="/admin/users"
            element={<UserManagement />}
          />

        </Route>

      </Route>


      {/* Unauthorized */}
      <Route
        path="/unauthorized"
        element={
          <div className="standalone-message">
            <h1>Access restricted</h1>
            <p>
              This page is not available for this account.
            </p>
          </div>
        }
      />


      {/* Default route */}
      <Route path="*" element={<HomeRedirect />} />

    </Routes>
  );
}



// MAIN APP
export default function App() {

  return (
    <BrowserRouter>

      <AuthProvider>

        <ThemeProvider>

          <ToastProvider>

            <AppRoutes />

          </ToastProvider>

        </ThemeProvider>

      </AuthProvider>

    </BrowserRouter>
  );
}
