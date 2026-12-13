"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const VISITOR_SESSION_KEY = "koda_visitor_session_id";
const HEARTBEAT_INTERVAL_MS = 60_000;

function getOrCreateVisitorSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(VISITOR_SESSION_KEY);
    if (existing) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
    window.sessionStorage.setItem(VISITOR_SESSION_KEY, generated);
    return generated;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
  }
}

function sendVisitHeartbeat(path: string): void {
  try {
    const sessionId = getOrCreateVisitorSessionId();
    const publicBase = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/+$/, "");
    const url = publicBase ? `${publicBase}/v1/platform/analytics/visit` : "/api/v1/platform/analytics/visit";

    void fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ session_id: sessionId, path }),
      keepalive: true,
    }).catch(() => {
      // Ignore analytics network errors
    });
  } catch {
    // Ignore analytics errors
  }
}

export function VisitorTracker() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    sendVisitHeartbeat(pathname);

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        sendVisitHeartbeat(pathname);
      }
    }, HEARTBEAT_INTERVAL_MS);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        sendVisitHeartbeat(pathname);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [pathname]);

  return null;
}
