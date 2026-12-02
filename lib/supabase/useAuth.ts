"use client";

import { useEffect, useState, useCallback } from "react";
import {
  clearDemoUser,
  CollectorUser,
  createSupabaseBrowserClient,
  getDemoUser,
  isSupabaseConfigured,
  setDemoUser,
} from "./client";

export function useCollectorAuth() {
  const [user, setUser] = useState<CollectorUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const supabase = createSupabaseBrowserClient();

    async function loadSession() {
      if (supabase) {
        const {
          data: { session },
        } = await supabase.auth.getSession();

        if (!active) return;
        if (session?.user) {
          const meta = session.user.user_metadata ?? {};
          setUser({
            id: session.user.id,
            email: session.user.email ?? "",
            handle:
              (meta.collector_handle as string) ||
              session.user.email?.split("@")[0] ||
              "collector",
            interest: (meta.primary_interest as string) || undefined,
            isDemo: false,
          });
          setLoading(false);
          return;
        }
      }

      // Local demo session fallback when Supabase isn't configured or active
      const demo = getDemoUser();
      if (active) {
        setUser(demo);
        setLoading(false);
      }
    }

    loadSession();

    if (supabase) {
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!active) return;
        if (session?.user) {
          const meta = session.user.user_metadata ?? {};
          setUser({
            id: session.user.id,
            email: session.user.email ?? "",
            handle:
              (meta.collector_handle as string) ||
              session.user.email?.split("@")[0] ||
              "collector",
            interest: (meta.primary_interest as string) || undefined,
            isDemo: false,
          });
        } else {
          setUser(getDemoUser());
        }
      });

      return () => {
        active = false;
        subscription.unsubscribe();
      };
    }

    return () => {
      active = false;
    };
  }, []);

  const signInDemo = useCallback(
    (email: string, handle?: string, interest?: string) => {
      const cleanHandle =
        handle?.trim().replace(/^@/, "") ||
        email.split("@")[0] ||
        "collector";
      const demoUser: CollectorUser = {
        id: "demo-collector",
        email: email || "collector@gallector.com",
        handle: cleanHandle,
        interest: interest || "Cameras & Vintage Tech",
        isDemo: true,
      };
      setDemoUser(demoUser);
      setUser(demoUser);
      return demoUser;
    },
    []
  );

  const signOut = useCallback(async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    clearDemoUser();
    setUser(null);
  }, []);

  return {
    user,
    loading,
    isConfigured: isSupabaseConfigured(),
    signInDemo,
    signOut,
  };
}
