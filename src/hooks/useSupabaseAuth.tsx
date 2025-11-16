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
    let isMounted = true;

    const initializeAuth = async () => {
      console.log("[Auth] Initializing auth state...");

      try {
        const { data, error } = await supabase.auth.getSession();

        if (!isMounted) {
          return;
        }

        const session = data?.session ?? null;
        console.log("[Auth] Initial session check:", {
          hasSession: !!session,
          hasUser: !!session?.user,
          error: error?.message,
        });

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          try {
            const profile = await fetchUserProfile(session.user.id);
            if (isMounted) {
              setProfile(profile);
            }
          } catch (profileError) {
            console.error("[Auth] Error fetching initial profile (non-critical):", profileError);
            if (isMounted) {
              setProfile(null);
            }
          }
        } else {
          setProfile(null);
        }
      } catch (error) {
        if (isMounted) {
          console.error("[Auth] Error getting initial session:", error);
          setSession(null);
          setUser(null);
          setProfile(null);
        }
      } finally {
        if (isMounted) {
          console.log("[Auth] Initial auth check complete");
          setLoading(false);
        }
      }
    };

    void initializeAuth();

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (!isMounted) {
        return;
      }

      console.log("[Auth] Auth state changed:", event, {
        hasSession: !!session,
        hasUser: !!session?.user,
      });

      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        try {
          const profile = await fetchUserProfile(session.user.id);
          if (isMounted) {
            setProfile(profile);
          }
        } catch (profileError) {
          console.error("[Auth] Error fetching profile on auth change:", profileError);
          if (isMounted) {
            setProfile(null);
          }
        }
      } else {
        setProfile(null);
      }

      if (isMounted) {
        setLoading(false);
      }
    });

    return () => {
      console.log("[Auth] Cleaning up auth subscription");
      isMounted = false;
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
    console.log("[Auth] ====== SIGN OUT FUNCTION STARTED ======");
    
    // Clear local state immediately (don't wait for Supabase call)
    console.log("[Auth] Clearing local state immediately...");
    setUser(null);
    setProfile(null);
    setSession(null);
    console.log("[Auth] ✅ Local state cleared");
    
    // Sign out from Supabase (non-blocking - don't wait for errors)
    console.log("[Auth] 📞 Calling supabase.auth.signOut()...");
    supabase.auth.signOut()
      .then(({ error }) => {
        if (error) {
          console.error("[Auth] ⚠️ Error signing out (non-critical):", error);
        } else {
          console.log("[Auth] ✅ Supabase signOut successful");
        }
      })
      .catch((error) => {
        console.error("[Auth] ⚠️ Exception during signOut (non-critical):", error);
      });
    
    console.log("[Auth] ====== SIGN OUT FUNCTION COMPLETED ======");
    // Don't throw errors - let the redirect happen regardless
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
