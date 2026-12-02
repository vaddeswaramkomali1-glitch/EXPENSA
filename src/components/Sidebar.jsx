
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import {
  LayoutDashboard,
  Users,
  ReceiptText,
  Tags,
  ChartNoAxesCombined,
  Settings,
  Wallet,
  PiggyBank,
  CalendarClock,
  UserRound,
  ChevronLeft,
  ChevronRight,
  X,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import "./Sidebar.css";

const userNavigation = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "dashboard",
  },
  {
    label: "Transactions",
    icon: ReceiptText,
    path: "transactions",
  },
  {
    label: "Accounts",
    icon: Wallet,
    path: "accounts",
  },
  {
    label: "Categories",
    icon: Tags,
    path: "categories",
  },
  {
    label: "Budgets",
    icon: ChartNoAxesCombined,
    path: "budgets",
  },
  {
    label: "Recurring Expenses",
    icon: CalendarClock,
    path: "recurring",
  },
  {
    label: "Savings Goals",
    icon: PiggyBank,
    path: "savings",
  },
  {
    label: "Reports",
    icon: ChartNoAxesCombined,
    path: "reports",
  },
  {
    label: "Profile",
    icon: UserRound,
    path: "profile",
  },
];

const adminNavigation = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    path: "admin-dashboard",
  },
  {
    label: "User Management",
    icon: Users,
    path: "users",
  },
  {
    label: "Transactions",
    icon: ReceiptText,
    path: "admin-transactions",
  },
  {
    label: "Categories",
    icon: Tags,
    path: "admin-categories",
  },
  {
    label: "System Reports",
    icon: ChartNoAxesCombined,
    path: "system-reports",
  },
  {
    label: "Settings",
    icon: Settings,
    path: "admin-settings",
  },
];

function Sidebar({
  role = "user",
  activeItem = "dashboard",
  onNavigate,
  collapsed = false,
  onToggle,
  mobileOpen = false,
  onClose,
  userName = "EXPENSA User",
  userEmail = "",
  onLogout,
}) {
  const shouldReduceMotion = useReducedMotion();

  const isAdmin = role === "admin";

  const navigation = isAdmin
    ? adminNavigation
    : userNavigation;

  const handleNavigation = (path) => {
    onNavigate?.(path);
    onClose?.();
  };

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="expensa-sidebar-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={[
          "expensa-sidebar",
          collapsed ? "expensa-sidebar-collapsed" : "",
          mobileOpen ? "expensa-sidebar-mobile-open" : "",
        ].join(" ")}
        animate={{
          width: collapsed ? 88 : 260,
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.25,
          ease: "easeInOut",
        }}
      >
        {/* Brand */}
        <div className="expensa-sidebar-brand">
          <div className="expensa-sidebar-logo">
            E
          </div>

          {!collapsed && (
            <div className="expensa-sidebar-brand-text">
              <h2>EXPENSA</h2>
              <span>Finance management</span>
            </div>
          )}

          <button
            type="button"
            className="expensa-sidebar-mobile-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* Role label */}
        <div className="expensa-sidebar-role">
          <ShieldCheck size={15} />

          {!collapsed && (
            <span>
              {isAdmin ? "ADMIN PANEL" : "PERSONAL WORKSPACE"}
            </span>
          )}
        </div>

        {/* Navigation */}
        <nav
          className="expensa-sidebar-navigation"
          aria-label="Main navigation"
        >
          {!collapsed && (
            <p className="expensa-sidebar-section-label">
              MENU
            </p>
          )}

          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.path;

            return (
              <button
                key={item.path}
                type="button"
                className={[
                  "expensa-sidebar-link",
                  isActive ? "active" : "",
                ].join(" ")}
                onClick={() => handleNavigation(item.path)}
                title={collapsed ? item.label : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="expensa-sidebar-active"
                    className="expensa-sidebar-active-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <Icon
                  className="expensa-sidebar-link-icon"
                  size={19}
                  strokeWidth={isActive ? 2.3 : 1.8}
                />

                {!collapsed && (
                  <span className="expensa-sidebar-link-label">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom area */}
        <div className="expensa-sidebar-bottom">
          <div className="expensa-sidebar-user">
            <div className="expensa-sidebar-avatar">
              {userName.charAt(0).toUpperCase()}
            </div>

            {!collapsed && (
              <div className="expensa-sidebar-user-info">
                <strong>{userName}</strong>
                <span>{isAdmin ? "Administrator" : "User"}</span>
                {userEmail && <small>{userEmail}</small>}
              </div>
            )}
          </div>

          {onLogout && (
            <button
              type="button"
              className="expensa-sidebar-logout"
              onClick={onLogout}
              title={collapsed ? "Log out" : undefined}
            >
              <LogOut size={18} />
              {!collapsed && <span>Log out</span>}
            </button>
          )}

          {/* Collapse button */}
          <button
            type="button"
            className="expensa-sidebar-toggle"
            onClick={onToggle}
            aria-label={
              collapsed ? "Expand sidebar" : "Collapse sidebar"
            }
          >
            {collapsed ? (
              <ChevronRight size={19} />
            ) : (
              <ChevronLeft size={19} />
            )}

            {!collapsed && <span>Collapse menu</span>}
          </button>
        </div>
      </motion.aside>
    </>
  );
}

export default Sidebar;
