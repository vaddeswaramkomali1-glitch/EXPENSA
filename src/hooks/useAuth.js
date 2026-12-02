
import { useAuth as useAuthContext } from "../context/AuthContext";

// Custom authentication hook.
function useAuth() {
  return useAuthContext();
}

export default useAuth;
