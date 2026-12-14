"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    try {
      const key = "royalens_real_analytics_v1";
      const raw = localStorage.getItem(key);
      const data = raw
        ? JSON.parse(raw)
        : { totalViews: 0, byPage: {} as Record<string, number>, byDay: {} as Record<string, number>, recent: [] as { path: string; time: string }[] };

      const today = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
      data.totalViews = (data.totalViews || 0) + 1;
      data.byPage[pathname] = (data.byPage[pathname] || 0) + 1;
      data.byDay[today] = (data.byDay[today] || 0) + 1;
      data.recent = [{ path: pathname, time: new Date().toLocaleTimeString("en-IN") }, ...(data.recent || [])].slice(0, 15);

      localStorage.setItem(key, JSON.stringify(data));
    } catch {}
  }, [pathname]);

  return null;
}
