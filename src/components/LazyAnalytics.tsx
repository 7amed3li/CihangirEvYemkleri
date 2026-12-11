"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Analytics = dynamic(
  () => import("@vercel/analytics/next").then((m) => m.Analytics),
  { ssr: false }
);

/**
 * Vercel Analytics after first interaction,
 * never competing with first paint. Page views still register for
 * engaged visits; bounce-before-interaction views are the trade.
 */
export default function LazyAnalytics() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const wake = () => setReady(true);
    window.addEventListener("pointerdown", wake, { once: true, passive: true });
    window.addEventListener("keydown", wake, { once: true });
    window.addEventListener("scroll", wake, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("scroll", wake);
    };
  }, [ready]);

  if (!ready) return null;
  return <Analytics />;
}
