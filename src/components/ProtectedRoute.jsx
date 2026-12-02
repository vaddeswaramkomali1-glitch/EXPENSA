
import { Navigate, Outlet } from "react-router-dom";

import LoadingScreen from "./LoadingScreen";

import "./ProtectedRoute.css";

function ProtectedRoute({
  isAuthenticated,
  isLoading = false,
  role,
  allowedRoles = [],
  children,
}) {
  // Show loading screen while authentication is being checked.
  if (isLoading) {
    return <LoadingScreen message="Checking your account..." />;
  }

  // Redirect visitors who are not logged in.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check whether the logged-in user's role is permitted.
  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(role)
  ) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Render the supplied page or nested routes.
  return children || <Outlet />;
}

export default ProtectedRoute;
