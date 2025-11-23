/**
 * Supabase Auth Context and Hook
 * Provides authentication state and methods throughout the application
 */

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { User, Session, AuthError } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase/client";

type UserRole = "ADMINISTRATORS" | "MANAGERS" | "AGENTS" | "CUSTOMERS";

interface UserProfile {
  user_id: string;
  name: string;
  last_name: string;
  email: string;
  mobile?: string;
  profile_picture?: string;
  role?: UserRole;
  account_id?: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  session: Session | null;
  loading: boolean;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ error: AuthError | null }>;
  signUp: (
    email: string,
    password: string,
    metadata?: {
      name?: string;
      lastName?: string;
      mobile?: string;
    },
  ) => Promise<{
    data: { user: User | null; session: Session | null } | null;
    error: AuthError | null;
  }>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  // Fetch user profile from database
  const fetchUserProfile = async (userId: string) => {
    try {
      console.log("[Auth] Fetching user profile for:", userId);
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (error) {
        console.error("[Auth] Error fetching user profile:", error);
        return null;
      }

      console.log("[Auth] User profile fetched successfully:", data);
      return data as UserProfile;
    } catch (error) {
      console.error("[Auth] Unexpected error fetching user profile:", error);
      return null;
    }
  };

  // Initialize auth state
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        fetchUserProfile(session.user.id).then(setProfile);
      }

      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("[Auth] Auth state changed, event:", event, "has session:", !!session);
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        // Fetch profile in background without blocking
        console.log("[Auth] Fetching profile in background for user:", session.user.id);
        fetchUserProfile(session.user.id).then((userProfile) => {
          console.log("[Auth] Profile fetch completed:", userProfile ? "success" : "not found");
          setProfile(userProfile);
        });
      } else {
        setProfile(null);
      }

      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { error };
  };

  const signUp = async (
    email: string,
    password: string,
    metadata?: { name?: string; lastName?: string; mobile?: string },
  ) => {
    console.log("[Auth] Starting sign up process for:", email);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata || {},
      },
    });
    
    if (error) {
      console.error("[Auth] Sign up failed:", error);
    } else {
      console.log("[Auth] Sign up successful, session:", data?.session ? "yes" : "no", "user:", data?.user?.id);
    }
    
    return { data: data ?? null, error };
  };

  const signOut = async () => {
    console.log("[Auth] Starting sign out process");

    let localSignOutError: Error | null = null;

    try {
      const { error } = await supabase.auth.signOut({ scope: "local" });
      if (error) {
        localSignOutError = error;
        console.error("[Auth] Error clearing local Supabase session:", error);
      } else {
        console.log("[Auth] Local Supabase session cleared");
      }
    } catch (error) {
      console.error("[Auth] Unexpected error during local signOut:", error);
      localSignOutError = error instanceof Error ? error : null;
    } finally {
      setUser(null);
      setProfile(null);
      setSession(null);
      setLoading(false);
      console.log("[Auth] Local auth state cleared");
    }

    supabase.auth
      .signOut({ scope: "global" })
      .then(({ error }) => {
        if (error) {
          console.error("[Auth] Error during global signOut:", error);
        } else {
          console.log("[Auth] Global signOut completed");
        }
      })
      .catch((error) => {
        console.error("[Auth] Unexpected failure during global signOut:", error);
      });

    if (localSignOutError) {
      throw localSignOutError;
    }
  };

  const refreshSession = async () => {
    const {
      data: { session },
    } = await supabase.auth.refreshSession();
    setSession(session);
    setUser(session?.user ?? null);

    if (session?.user) {
      const userProfile = await fetchUserProfile(session.user.id);
      setProfile(userProfile);
    }
  };

  const value = {
    user,
    profile,
    session,
    loading,
    signIn,
    signUp,
    signOut,
    refreshSession,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
