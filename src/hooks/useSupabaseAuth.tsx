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
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("user_id", userId)
        .single();

      if (error) {
        console.error("Error fetching user profile:", error);
        return null;
      }

      return data as UserProfile;
    } catch (error) {
      console.error("Error fetching user profile:", error);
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
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        const userProfile = await fetchUserProfile(session.user.id);
        setProfile(userProfile);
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
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata || {},
      },
    });
    return { data: data ?? null, error };
  };

  const signOut = async () => {
    try {
      console.log("[Auth] Starting sign out process");
      
      // Sign out from Supabase - this clears the session and cookies
      const { error } = await supabase.auth.signOut();
      
      if (error) {
        console.error("[Auth] Error signing out:", error);
        throw error;
      }
      
      console.log("[Auth] Supabase signOut successful, clearing local state");
      
      // Clear local state immediately
      setUser(null);
      setProfile(null);
      setSession(null);
      
      console.log("[Auth] Local state cleared - session terminated");
      
      // Verify session is cleared
      const { data: sessionCheck } = await supabase.auth.getSession();
      if (sessionCheck?.session) {
        console.warn("[Auth] Session still exists after signOut, forcing clear");
        // Force clear if session still exists
        await supabase.auth.signOut();
      }
      
      console.log("[Auth] Sign out process completed successfully");
    } catch (error) {
      console.error("[Auth] Failed to sign out:", error);
      // Clear local state even if signOut fails
      setUser(null);
      setProfile(null);
      setSession(null);
      
      // Try one more time to clear session
      try {
        await supabase.auth.signOut();
      } catch (retryError) {
        console.error("[Auth] Retry signOut also failed:", retryError);
      }
      
      throw error;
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
