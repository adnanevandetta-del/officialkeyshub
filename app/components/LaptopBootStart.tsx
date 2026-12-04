"use client";

import { useEffect, useState } from "react";

// The hero laptop stays closed until someone taps it (or points at it with a
// mouse), so nothing animates while the page loads and site speed is unchanged.
export default function LaptopBootStart({ targetId }: { targetId: string }) {
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    if (started) {
      el.classList.add("lb-go");
      return;
    }
    // Mouse users: start on hover. Touch screens need the tap.
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setStarted(true);
    };
    el.addEventListener("pointerenter", onEnter);
    return () => el.removeEventListener("pointerenter", onEnter);
  }, [targetId, started]);

  if (started) return null;
  return (
    <button
      type="button"
      onClick={() => setStarted(true)}
      className="lb-tap absolute left-1/2 top-[38%] z-10 -translate-x-1/2 -translate-y-1/2 inline-flex items-center gap-2 rounded-full bg-[#0b1f3a] px-4 py-2.5 text-sm font-extrabold text-white shadow-[0_12px_26px_-12px_rgba(11,31,58,0.8)] ring-4 ring-white/70 hover:bg-[#0067b8]"
    >
      <i className="fas fa-power-off text-[#5fb3ff]" aria-hidden="true" /> Tap to open
    </button>
  );
}
