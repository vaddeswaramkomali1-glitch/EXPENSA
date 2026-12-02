
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  signUp,
  signIn,
  signOut,
  getCurrentSession,
  getUserProfile,
  resetPassword as sendResetEmail,
  updatePassword as changePassword,
} from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const role = profile?.role || "user";
  const isAuthenticated = Boolean(user && session);
  const isAdmin = role === "admin";

  // Create a default profile if no profile row is available
  async function loadProfile(currentUser) {
    try {
      const userProfile = await getUserProfile(currentUser.id);

      return userProfile || {
        id: currentUser.id,
        full_name: currentUser.user_metadata?.full_name || "",
        role: "user",
      };
    } catch (error) {
      console.error("Profile loading error:", error);

      return {
        id: currentUser.id,
        full_name: currentUser.user_metadata?.full_name || "",
        role: "user",
      };
    }
  }

  // Restore session when the app opens
  useEffect(() => {
    let active = true;

    async function loadSession() {
      try {
        const currentSession = await getCurrentSession();

        if (!active) return;

        if (currentSession) {
          setSession(currentSession);
          setUser(currentSession.user);

          const userProfile = await loadProfile(currentSession.user);

          if (active) setProfile(userProfile);
        }
      } catch (error) {
        console.error("Session loading error:", error);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    loadSession();

    return () => {
      active = false;
    };
  }, []);

  // LOGIN
  async function login(email, password) {
    try {
      const result = await signIn(email, password);

      const userProfile = await loadProfile(result.user);

      setUser(result.user);
      setSession(result.session);
      setProfile(userProfile);

      return {
        success: true,
        user: result.user,
        session: result.session,
        profile: userProfile,
      };
    } catch (error) {
      console.error("Login error:", error);
      return { error };
    }
  }

  // REGISTER
  async function register(email, password, fullName) {
    try {
      const result = await signUp(fullName, email, password);

      if (result.session && result.user) {
        const userProfile = await loadProfile(result.user);

        setUser(result.user);
        setSession(result.session);
        setProfile(userProfile);
      }

      return {
        success: true,
        user: result.user,
        session: result.session,
      };
    } catch (error) {
      console.error("Registration error:", error);
      return { error };
    }
  }

  // LOGOUT
  async function logout() {
    try {
      await signOut();

      setUser(null);
      setSession(null);
      setProfile(null);

      return { error: null };
    } catch (error) {
      return { error };
    }
  }

  // PASSWORD RESET EMAIL
  async function resetPassword(email) {
    try {
      await sendResetEmail(email);
      return { error: null };
    } catch (error) {
      return { error };
    }
  }

  // UPDATE PASSWORD
  async function updatePassword(newPassword) {
    try {
      await changePassword(newPassword);
      return { error: null };
    } catch (error) {
      return { error };
    }
  }

  function updateProfile(updatedProfile) {
    setProfile((previous) => ({
      ...previous,
      ...updatedProfile,
    }));
  }

  function clearAuth() {
    setUser(null);
    setSession(null);
    setProfile(null);
  }

  function setAuthLoading(value) {
    setIsLoading(value);
  }

  const value = {
    user,
    session,
    profile,
    role,
    isAdmin,
    isAuthenticated,
    isLoading,
    login,
    register,
    logout,
    resetPassword,
    updatePassword,
    updateProfile,
    clearAuth,
    setAuthLoading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

export default AuthContext;
