
import useAuth from "./useAuth";

function useRole() {
  const { role, isAuthenticated } = useAuth();

  const isAdmin = isAuthenticated && role === "admin";
  const isUser = isAuthenticated && role === "user";

  // Check for one specific role.
  const hasRole = (requiredRole) => {
    return isAuthenticated && role === requiredRole;
  };

  // Check whether the user has any one of the specified roles.
  const hasAnyRole = (allowedRoles = []) => {
    return (
      isAuthenticated &&
      allowedRoles.includes(role)
    );
  };

  return {
    role,
    isAdmin,
    isUser,
    isAuthenticated,
    hasRole,
    hasAnyRole,
  };
}

export default useRole;
