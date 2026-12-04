"use client";

import { useEffect } from "react";

// Starts the hero laptop animation only after the page has loaded and the
// browser is idle, so it never competes with loading. Works on a fresh visit
// and when arriving from another page of the site.
export default function LaptopBootStart({ targetId }: { targetId: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    let idleId: number | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const go = () => el.classList.add("lb-go");
    const whenIdle = () => {
      if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(go, { timeout: 2500 });
      else timer = setTimeout(go, 300);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    return () => {
      window.removeEventListener("load", whenIdle);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timer) clearTimeout(timer);
    };
  }, [targetId]);
  return null;
}
