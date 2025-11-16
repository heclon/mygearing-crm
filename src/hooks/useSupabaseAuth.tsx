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
    console.log("[Auth] Initializing auth state...");
    
    // Get initial session with error handling
    supabase.auth.getSession()
      .then(({ data: { session }, error }) => {
        console.log("[Auth] Initial session check:", { 
          hasSession: !!session, 
          hasUser: !!session?.user,
          error: error?.message 
        });
        
        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          console.log("[Auth] Fetching user profile for:", session.user.id);
          // Don't wait for profile fetch - it's not critical for auth state
          fetchUserProfile(session.user.id)
            .then((profile) => {
              console.log("[Auth] User profile fetched:", profile ? "success" : "null");
              setProfile(profile);
            })
            .catch((error) => {
              console.error("[Auth] Error fetching profile (non-critical):", error);
              // Profile fetch failure shouldn't block auth
            });
        } else {
          console.log("[Auth] No session found");
        }

        console.log("[Auth] Setting loading to false");
        setLoading(false);
      })
      .catch((error) => {
        console.error("[Auth] Error getting initial session:", error);
        // Even on error, set loading to false so UI doesn't hang
        setLoading(false);
      });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log("[Auth] Auth state changed:", event, { hasSession: !!session, hasUser: !!session?.user });
      
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        try {
          const userProfile = await fetchUserProfile(session.user.id);
          console.log("[Auth] Profile fetched on auth change:", userProfile ? "success" : "null");
          setProfile(userProfile);
        } catch (error) {
          console.error("[Auth] Error fetching profile on auth change:", error);
          // Don't block auth state update if profile fetch fails
        }
      } else {
        setProfile(null);
      }

      console.log("[Auth] Setting loading to false after auth change");
      setLoading(false);
    });

    return () => {
      console.log("[Auth] Cleaning up auth subscription");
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
    console.log("[Auth] Current user:", user?.id);
    console.log("[Auth] Current session exists:", !!session);
    
    try {
      console.log("[Auth] 📞 Calling supabase.auth.signOut()...");
      const signOutStartTime = Date.now();
      
      // Sign out from Supabase - this clears the session and cookies
      const { error } = await supabase.auth.signOut();
      
      const signOutDuration = Date.now() - signOutStartTime;
      console.log(`[Auth] Supabase signOut response received in ${signOutDuration}ms`);
      
      if (error) {
        console.error("[Auth] ❌ Error signing out:", error);
        console.error("[Auth] Error code:", error?.status);
        console.error("[Auth] Error message:", error?.message);
        throw error;
      }
      
      console.log("[Auth] ✅ Supabase signOut successful, clearing local state");
      
      // Clear local state immediately
      console.log("[Auth] Clearing user state...");
      setUser(null);
      console.log("[Auth] Clearing profile state...");
      setProfile(null);
      console.log("[Auth] Clearing session state...");
      setSession(null);
      
      console.log("[Auth] ✅ Local state cleared - session terminated");
      
      // Verify session is cleared
      console.log("[Auth] Verifying session is cleared...");
      const { data: sessionCheck, error: sessionCheckError } = await supabase.auth.getSession();
      
      if (sessionCheckError) {
        console.warn("[Auth] ⚠️ Error checking session:", sessionCheckError);
      }
      
      if (sessionCheck?.session) {
        console.warn("[Auth] ⚠️ Session still exists after signOut!");
        console.warn("[Auth] Session data:", sessionCheck.session);
        console.warn("[Auth] Forcing clear...");
        // Force clear if session still exists
        const { error: retryError } = await supabase.auth.signOut();
        if (retryError) {
          console.error("[Auth] ❌ Retry signOut failed:", retryError);
        } else {
          console.log("[Auth] ✅ Retry signOut successful");
        }
      } else {
        console.log("[Auth] ✅ Session verified as cleared");
      }
      
      console.log("[Auth] ====== SIGN OUT FUNCTION COMPLETED SUCCESSFULLY ======");
    } catch (error) {
      console.error("[Auth] ❌❌❌ SIGN OUT FUNCTION FAILED ❌❌❌");
      console.error("[Auth] Error type:", (error as any)?.constructor?.name);
      console.error("[Auth] Error message:", (error as any)?.message);
      console.error("[Auth] Error stack:", (error as any)?.stack);
      
      // Clear local state even if signOut fails
      console.log("[Auth] Clearing local state despite error...");
      setUser(null);
      setProfile(null);
      setSession(null);
      console.log("[Auth] ✅ Local state cleared");
      
      // Try one more time to clear session
      console.log("[Auth] Attempting retry signOut...");
      try {
        const { error: retryError } = await supabase.auth.signOut();
        if (retryError) {
          console.error("[Auth] ❌ Retry signOut also failed:", retryError);
        } else {
          console.log("[Auth] ✅ Retry signOut successful");
        }
      } catch (retryError) {
        console.error("[Auth] ❌ Retry signOut exception:", retryError);
      }
      
      console.log("[Auth] ====== SIGN OUT FUNCTION ERROR HANDLED ======");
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
