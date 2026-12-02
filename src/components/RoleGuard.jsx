
import { Fragment } from "react";

import "./RoleGuard.css";

function RoleGuard({
  role,
  allowedRoles = [],
  children,
  fallback = null,
}) {
  // If no roles are specified, allow the content.
  if (allowedRoles.length === 0) {
    return <Fragment>{children}</Fragment>;
  }

  // Check whether the current role is allowed.
  const hasAccess = allowedRoles.includes(role);

  // Show fallback content if access is denied.
  if (!hasAccess) {
    return <Fragment>{fallback}</Fragment>;
  }

  return (
    <div className="expensa-role-guard">
      {children}
    </div>
  );
}

export default RoleGuard;
