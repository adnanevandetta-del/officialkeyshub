import Image from "next/image";
import Link from "next/link";
import { getProductBoxImage, getProductIcon } from "../lib/productImage";
import LaptopBootStart from "./LaptopBootStart";

// Hero visual: a closed laptop that, when tapped (or hovered with a mouse),
// opens its lid, boots with our four-pane window mark and a loading ring, then
// shows the featured products and "Windows is activated". Pure CSS animation
// started by a tiny client button; nothing moves during page load. People who
// turn motion off get the finished screen straight away.
// The boot mark is our own drawing (as on our product boxes), not Microsoft's logo.

export interface LaptopItem {
  name: string;
  slug: string;
}

const KEY_ROWS = [14, 14, 13, 12];
const SPACE_ROW = [1, 1, 1, 6, 1, 1, 1];
const ROWS = [...KEY_ROWS.map((n, r) => Array.from({ length: n }, (_, k) => ((r === 2 && k === n - 1) || (r === 3 && (k === 0 || k === n - 1)) ? 1.7 : 1))), SPACE_ROW];

export default function LaptopBoot({ items }: { items: LaptopItem[] }) {
  return (
    <div id="okh-laptop-boot" className="lb-stage relative mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[560px]">
      <div aria-hidden="true" className="lb-glow" />
      <div className="lb-laptop">
        {/* lid */}
        <div className="lb-lid">
          <div className="lb-shell" />
          <div className="lb-screen">
            {/* desktop (sits underneath the boot screen) */}
            <div className="lb-products">
              {items.map((it) => (
                <Link key={it.slug} href={`/products/${it.slug}`} aria-label={it.name} className="lb-box group">
                  <Image
                    src={getProductBoxImage(it.name)}
                    alt={`${it.name} box`}
                    width={564}
                    height={780}
                    unoptimized
                    priority
                    className="h-auto w-full drop-shadow-[0_12px_14px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.03]"
                  />
                </Link>
              ))}
            </div>
            <div className="lb-toast">
              <span className="lb-check">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              </span>
              Windows is activated
            </div>

            {/* boot screen: logo + loading ring, fades away to the desktop */}
            <div className="lb-boot" aria-hidden="true">
              <Image src={getProductIcon("Windows 11 Pro")} alt="" width={260} height={260} unoptimized className="lb-logo" />
              <span className="lb-spinner" />
            </div>
          </div>
        </div>

        {/* keyboard deck */}
        <div className="lb-base" aria-hidden="true">
          <div className="lb-deck" />
          <div className="lb-keys">
            {ROWS.map((row, r) => (
              <div key={r} className="lb-keyrow">
                {row.map((w, k) => (
                  <span key={k} style={{ flex: w }} />
                ))}
              </div>
            ))}
          </div>
          <div className="lb-pad" />
          <div className="lb-front" />
        </div>
      </div>

      <style>{CSS}</style>
      {/* Plays only when tapped (or hovered with a mouse), so nothing moves
          while the page loads. Without JS it plays at once. */}
      <noscript>
        <style>{FINISHED}</style>
      </noscript>
      <LaptopBootStart targetId="okh-laptop-boot" />
    </div>
  );
}

// The finished, activated screen with no motion (reduced motion / no JS).
const FINISHED = `.lb-stage .lb-lid{transform:none;animation:none}.lb-stage .lb-boot{display:none}.lb-stage .lb-products,.lb-stage .lb-toast{opacity:1;animation:none}.lb-tap{display:none!important}`;

const CSS = `
/* Nothing is animated until .lb-go is added (on tap / mouse hover).
   Even paused animations cost page speed, so they are only attached then. */
.lb-glow{position:absolute;inset:-6% -6% 4%;border-radius:50%;background:radial-gradient(closest-side,#cfe5ff,transparent)}
.lb-laptop{position:relative}

/* 1. lid opens */
.lb-lid{position:relative;margin:0 5%;aspect-ratio:16/10.2;transform-origin:50% 100%;transform:scaleY(.03)}
.lb-go .lb-lid{animation:lb-open 1.3s .3s cubic-bezier(.33,1.2,.45,1) both}
@keyframes lb-open{0%{transform:scaleY(.03)}100%{transform:none}}
.lb-shell{position:absolute;inset:0;border-radius:14px 14px 4px 4px;background:#0d1424;box-shadow:0 30px 60px -28px rgba(11,31,58,.7);outline:1px solid rgba(0,0,0,.4)}
.lb-screen{position:absolute;inset:6px 6px 10px;border-radius:6px;overflow:hidden;background:radial-gradient(120% 90% at 70% 10%,#3b8cff 0%,#1659c7 38%,#0a2f7a 72%,#071b4a 100%)}
@media (min-width:640px){.lb-shell{border-radius:18px 18px 4px 4px}.lb-screen{inset:9px 9px 14px;border-radius:8px}}

/* 2. boot screen, then fades to the desktop */
.lb-boot{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10%;background:radial-gradient(80% 70% at 50% 45%,#0e1d3f,#04070f)}
.lb-go .lb-boot{animation:lb-boot .6s 2.9s ease-in both}
@keyframes lb-boot{from{opacity:1}to{opacity:0;visibility:hidden}}
.lb-logo{width:22%;height:auto;filter:drop-shadow(0 0 14px rgba(0,149,247,.6))}
.lb-spinner{width:7%;aspect-ratio:1;border-radius:50%;border:2px solid rgba(255,255,255,.18);border-top-color:#fff}
.lb-go .lb-spinner{animation:lb-spin .9s linear 3 both}
@keyframes lb-spin{to{transform:rotate(360deg)}}

/* 3. products, then the activated line */
.lb-products{position:absolute;inset:9% 7% auto;display:grid;grid-template-columns:repeat(3,1fr);gap:7%;align-items:end;justify-items:center;opacity:0}
.lb-go .lb-products{animation:lb-pop .7s 3.3s cubic-bezier(.2,1.4,.4,1) both}
@keyframes lb-pop{0%{opacity:0;transform:translateY(24px) scale(.6)}100%{opacity:1;transform:none}}
.lb-box{display:block;width:80%}
.lb-toast{position:absolute;left:50%;bottom:9%;display:flex;align-items:center;gap:7px;white-space:nowrap;font-weight:800;line-height:1.1;color:#fff;font-size:clamp(10px,2.7vw,15px);text-shadow:0 1px 2px rgba(0,0,0,.45);transform:translateX(-50%);opacity:0}
.lb-go .lb-toast{animation:lb-toast .5s 3.9s ease-out both}
@keyframes lb-toast{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
.lb-check{display:flex;flex-shrink:0;align-items:center;justify-content:center;width:clamp(18px,4vw,26px);height:clamp(18px,4vw,26px);border-radius:999px;background:#059669}
.lb-check svg{width:60%;height:60%}

/* keyboard deck (static) */
.lb-base{position:relative;margin-top:-1px;aspect-ratio:100/24}
.lb-deck{position:absolute;inset:0;clip-path:polygon(4.5% 0,95.5% 0,100% 100%,0 100%);background:linear-gradient(180deg,#c9d0da 0%,#eef1f5 14%,#e2e6ec 100%)}
.lb-keys{position:absolute;left:11%;right:11%;top:11%;height:50%;display:flex;flex-direction:column;gap:3.5%;clip-path:polygon(1.5% 0,98.5% 0,100% 100%,0 100%)}
.lb-keyrow{display:flex;flex:1;gap:.9%}
.lb-keyrow span{border-radius:2px;background:#2b3240}
.lb-pad{position:absolute;left:35%;width:30%;top:68%;height:24%;border-radius:4px;background:linear-gradient(180deg,#d0d5dd,#dde1e7);outline:1px solid rgba(0,0,0,.08)}
.lb-front{position:absolute;left:0;right:0;top:100%;height:5px;border-radius:0 0 10px 10px;background:linear-gradient(180deg,#c3cbd7,#9aa5b5);box-shadow:0 14px 24px -12px rgba(11,31,58,.55)}
@media (min-width:640px){.lb-front{height:7px;border-radius:0 0 14px 14px}}

/* Motion turned off: jump straight to the finished, activated screen. */
@media (prefers-reduced-motion:reduce){${FINISHED}}
`;
