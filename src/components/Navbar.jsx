
import { useEffect, useRef, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Search,
  Bell,
  Menu,
  UserRound,
  Settings,
  LogOut,
  ChevronDown,
  X,
  CheckCheck,
} from "lucide-react";

import "./Navbar.css";

function Navbar({
  title = "Dashboard",
  subtitle = "Welcome back to EXPENSA",
  userName = "EXPENSA User",
  userEmail = "",
  userRole = "User",
  notificationCount = 0,
  notifications = [],
  onSearch,
  onMenuClick,
  onProfileClick,
  onSettingsClick,
  onLogout,
  onNotificationClick,
  onMarkAllRead,
}) {
  const [searchValue, setSearchValue] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  const shouldReduceMotion = useReducedMotion();

  // Close dropdowns when clicking outside.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // Search handler.
  const handleSearch = (event) => {
    const value = event.target.value;

    setSearchValue(value);
    onSearch?.(value);
  };

  const toggleProfile = () => {
    setProfileOpen((previous) => !previous);
    setNotificationsOpen(false);
  };

  const toggleNotifications = () => {
    setNotificationsOpen((previous) => !previous);
    setProfileOpen(false);
  };

  const closeMenus = () => {
    setProfileOpen(false);
    setNotificationsOpen(false);
  };

  const formatNotificationTime = (time) => {
    if (!time) return "";

    return time;
  };

  return (
    <header className="expensa-navbar">
      {/* Left section */}
      <div className="expensa-navbar-left">
        <button
          type="button"
          className="expensa-navbar-menu"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>

        <div className="expensa-navbar-heading">
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </div>

      {/* Right section */}
      <div className="expensa-navbar-right">
        {/* Search */}
        <div className="expensa-navbar-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search anything..."
            value={searchValue}
            onChange={handleSearch}
            aria-label="Search"
          />

          {searchValue && (
            <button
              type="button"
              className="expensa-search-clear"
              onClick={() => {
                setSearchValue("");
                onSearch?.("");
              }}
              aria-label="Clear search"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Notifications */}
        <div
          className="expensa-navbar-action-wrapper"
          ref={notificationRef}
        >
          <motion.button
            type="button"
            className={`expensa-navbar-icon-button ${
              notificationsOpen ? "active" : ""
            }`}
            onClick={toggleNotifications}
            whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
            aria-label={`Notifications, ${notificationCount} unread`}
            aria-expanded={notificationsOpen}
          >
            <Bell size={20} />

            {notificationCount > 0 && (
              <span className="expensa-notification-badge">
                {notificationCount > 99
                  ? "99+"
                  : notificationCount}
              </span>
            )}
          </motion.button>

          <AnimatePresence>
            {notificationsOpen && (
              <motion.div
                className="expensa-notification-dropdown"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 10, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <div className="expensa-dropdown-heading">
                  <div>
                    <h3>Notifications</h3>
                    <span>
                      {notificationCount} unread notifications
                    </span>
                  </div>

                  {onMarkAllRead && (
                    <button
                      type="button"
                      onClick={() => {
                        onMarkAllRead();
                      }}
                      aria-label="Mark all notifications as read"
                    >
                      <CheckCheck size={17} />
                    </button>
                  )}
                </div>

                <div className="expensa-notification-list">
                  {notifications.length > 0 ? (
                    notifications.map((notification) => (
                      <button
                        type="button"
                        key={notification.id}
                        className={`expensa-notification-item ${
                          notification.unread ? "unread" : ""
                        }`}
                        onClick={() => {
                          onNotificationClick?.(notification);
                          closeMenus();
                        }}
                      >
                        <span className="expensa-notification-dot" />

                        <span className="expensa-notification-text">
                          <strong>{notification.title}</strong>
                          <small>{notification.message}</small>
                          <time>
                            {formatNotificationTime(
                              notification.time
                            )}
                          </time>
                        </span>
                      </button>
                    ))
                  ) : (
                    <div className="expensa-notification-empty">
                      <Bell size={25} />
                      <p>No notifications yet</p>
                      <span>
                        You're all caught up.
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div
          className="expensa-navbar-action-wrapper"
          ref={profileRef}
        >
          <button
            type="button"
            className="expensa-navbar-profile"
            onClick={toggleProfile}
            aria-expanded={profileOpen}
            aria-label="Open profile menu"
          >
            <span className="expensa-navbar-avatar">
              {userName.charAt(0).toUpperCase()}
            </span>

            <span className="expensa-navbar-profile-info">
              <strong>{userName}</strong>
              <small>{userRole}</small>
            </span>

            <ChevronDown
              className={`expensa-profile-chevron ${
                profileOpen ? "rotated" : ""
              }`}
              size={16}
            />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                className="expensa-profile-dropdown"
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 10, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <div className="expensa-profile-dropdown-header">
                  <span className="expensa-navbar-avatar large">
                    {userName.charAt(0).toUpperCase()}
                  </span>

                  <div>
                    <strong>{userName}</strong>
                    <small>{userEmail || userRole}</small>
                  </div>
                </div>

                <div className="expensa-profile-dropdown-divider" />

                <button
                  type="button"
                  onClick={() => {
                    onProfileClick?.();
                    closeMenus();
                  }}
                >
                  <UserRound size={17} />
                  <span>My Profile</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSettingsClick?.();
                    closeMenus();
                  }}
                >
                  <Settings size={17} />
                  <span>Settings</span>
                </button>

                <div className="expensa-profile-dropdown-divider" />

                <button
                  type="button"
                  className="expensa-profile-logout"
                  onClick={() => {
                    onLogout?.();
                    closeMenus();
                  }}
                >
                  <LogOut size={17} />
                  <span>Log out</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
