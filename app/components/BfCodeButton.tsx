"use client";

import { useState } from "react";
import { BF_CODE } from "../lib/promo";

// The Black Friday code, blurred until it's tapped. The tap reveals it and
// copies it. One component, so the top bar and the product strip always show
// the same code the same way.
export default function BfCodeButton({ className = "h-7 px-2.5 text-[12px] sm:text-sm" }: { className?: string }) {
  const [revealed, setRevealed] = useState(false);
  const [copied, setCopied] = useState(false);

  const reveal = () => {
    setRevealed(true);
    try {
      navigator.clipboard.writeText(BF_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard blocked: the code is visible now anyway
    }
  };

  return (
    <button
      type="button"
      onClick={reveal}
      className={`inline-flex items-center gap-1.5 rounded-md border border-emerald-400/60 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 font-mono font-bold tracking-wide transition-colors ${className}`}
      aria-label={revealed ? `Copy code ${BF_CODE}` : "Reveal and copy the discount code"}
    >
      <span className={`transition-[filter] duration-300 ${revealed ? "" : "blur-[4px] select-none"}`} aria-hidden={!revealed}>
        {BF_CODE}
      </span>
      <i className={`fas ${copied ? "fa-check" : revealed ? "fa-copy" : "fa-eye"} text-[10px]`} aria-hidden="true"></i>
    </button>
  );
}
