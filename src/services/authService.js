
import { supabase } from "./supabase";

// REGISTER
export async function register(email, password, fullName) {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim().toLowerCase(),
    password,
    options: {
      data: {
        full_name: fullName.trim(),
      },
    },
  });

  if (error) throw error;

  return {
    user: data.user,
    session: data.session,
  };
}

// LOGIN
export async function login(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email.trim().toLowerCase(),
    password,
  });

  if (error) throw error;

  return {
    user: data.user,
    session: data.session,
  };
}

// LOGOUT
export async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) throw error;
  return true;
}

// GET CURRENT SESSION
export async function getCurrentSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error) throw error;
  return data.session;
}

// AUTH STATE LISTENER
export function onAuthStateChange(callback) {
  return supabase.auth.onAuthStateChange(callback);
}

// GET USER PROFILE
export async function getUserProfile(userId) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();

  if (error) throw error;
  return data;
}

// SEND PASSWORD RESET EMAIL
export async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(
    email.trim().toLowerCase(),
    {
      redirectTo: `${window.location.origin}/reset-password`,
    }
  );

  if (error) throw error;
  return true;
}

// UPDATE PASSWORD
export async function updatePassword(newPassword) {
  const { data, error } = await supabase.auth.updateUser({
    password: newPassword,
  });

  if (error) throw error;
  return data.user;
}

// COMPATIBILITY EXPORTS
// AuthContext calls signUp(fullName, email, password)
export async function signUp(fullName, email, password) {
  return register(email, password, fullName);
}

export async function signIn(email, password) {
  return login(email, password);
}

export async function signOut() {
  return logout();
}

export async function sendResetEmail(email) {
  return resetPassword(email);
}
