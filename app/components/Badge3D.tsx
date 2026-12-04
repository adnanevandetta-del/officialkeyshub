// A glossy, raised "3D" badge for an icon: gradient body, top shine, a darker
// lower lip and a soft coloured shadow. Pure CSS, so it costs nothing to load
// and stays sharp at any size. Put any white icon inside.

export type BadgeTone = "blue" | "orange" | "indigo" | "emerald" | "sky";

const TONES: Record<BadgeTone, { body: string; lip: string; glow: string }> = {
  blue: { body: "from-[#4aa8ff] via-[#0a78d6] to-[#0058a3]", lip: "#00427d", glow: "rgba(0,103,184,0.55)" },
  sky: { body: "from-[#6fd3ff] via-[#1aa7e8] to-[#0479b8]", lip: "#03608f", glow: "rgba(4,121,184,0.5)" },
  orange: { body: "from-[#ffad73] via-[#f07a35] to-[#cf4f14]", lip: "#a73c0c", glow: "rgba(227,97,31,0.55)" },
  indigo: { body: "from-[#a3a8ff] via-[#6a62f0] to-[#4338ca]", lip: "#3229a3", glow: "rgba(79,70,229,0.5)" },
  emerald: { body: "from-[#5fe3ab] via-[#14b880] to-[#048a5e]", lip: "#036b49", glow: "rgba(5,150,105,0.55)" },
};

export default function Badge3D({
  tone,
  children,
  className = "h-14 w-14 rounded-2xl",
}: {
  tone: BadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const t = TONES[tone];
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex flex-shrink-0 items-center justify-center overflow-hidden bg-gradient-to-b ${t.body} text-white ${className}`}
      style={{
        boxShadow: `0 4px 0 ${t.lip}, 0 14px 22px -8px ${t.glow}, inset 0 1.5px 0 rgba(255,255,255,0.55), inset 0 -2px 4px rgba(0,0,0,0.18)`,
      }}
    >
      {/* top shine */}
      <span className="pointer-events-none absolute inset-x-[8%] top-[5%] h-[46%] rounded-[inherit] bg-gradient-to-b from-white/55 to-white/0" />
      <span className="relative drop-shadow-[0_1.5px_1px_rgba(0,0,0,0.3)]">{children}</span>
    </span>
  );
}
