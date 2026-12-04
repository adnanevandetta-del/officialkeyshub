import Image from "next/image";
import Link from "next/link";
import { getProductBoxImage, getProductIcon } from "../lib/productImage";

// Hero visual: a closed laptop opens its lid, boots with our four-pane window
// mark and a loading ring, then shows the featured products and "Windows is
// activated". Pure CSS (no client JavaScript, no libraries), plays once on
// load. People who turn motion off get the finished screen straight away.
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
    <div className="lb-stage relative mx-auto w-full max-w-[360px] sm:max-w-[480px] lg:max-w-[560px]">
      <div aria-hidden="true" className="lb-glow" />
      <div className="lb-laptop">
        {/* lid */}
        <div className="lb-lid">
          <div className="lb-shell" />
          <div className="lb-screen">
            <span className="lb-dark" aria-hidden="true" />

            <div className="lb-boot" aria-hidden="true">
              <Image src={getProductIcon("Windows 11 Pro")} alt="" width={260} height={260} unoptimized className="lb-logo" />
              <span className="lb-spinner">
                {[0, 1, 2, 3, 4, 5].map((k) => (
                  <i key={k} style={{ animationDelay: `${(k * 0.12).toFixed(2)}s` }} />
                ))}
              </span>
            </div>

            <span className="lb-wall" aria-hidden="true" />
            <div className="lb-products">
              {items.map((it, i) => (
                <Link key={it.slug} href={`/products/${it.slug}`} aria-label={it.name} className="lb-box group" style={{ animationDelay: `${(3.45 + i * 0.22).toFixed(2)}s` }}>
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
                <i className="lb-pulse" aria-hidden="true" />
              </span>
              Windows is activated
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
    </div>
  );
}

const CSS = `
.lb-stage{perspective:1400px;perspective-origin:50% 20%}
.lb-glow{position:absolute;inset:-6% -6% 4%;border-radius:50%;background:radial-gradient(closest-side,#cfe5ff,transparent);opacity:0;animation:lb-in .9s 1.2s ease-out both}
.lb-laptop{position:relative;transform-style:preserve-3d;transform:rotateX(10deg);animation:lb-settle 1.4s 4.4s ease-in-out both}

.lb-lid{position:relative;margin:0 5%;aspect-ratio:16/10.2;transform-origin:50% 100%;transform-style:preserve-3d;animation:lb-open 1.3s .5s cubic-bezier(.33,1.2,.45,1) both}
@keyframes lb-open{0%{transform:rotateX(-88deg)}100%{transform:rotateX(0)}}
.lb-shell{position:absolute;inset:0;border-radius:14px 14px 4px 4px;background:#0d1424;box-shadow:0 30px 60px -28px rgba(11,31,58,.7);outline:1px solid rgba(0,0,0,.4)}
.lb-screen{position:absolute;inset:6px 6px 10px;border-radius:6px;overflow:hidden;background:#000}
@media (min-width:640px){.lb-shell{border-radius:18px 18px 4px 4px}.lb-screen{inset:9px 9px 14px;border-radius:8px}}

.lb-dark{position:absolute;inset:0;background:radial-gradient(80% 70% at 50% 45%,#0e1d3f,#04070f);opacity:0;animation:lb-in .5s 1.5s ease-out both}

.lb-boot{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10%;opacity:0;animation:lb-boot 1.6s 1.7s ease-in-out both}
@keyframes lb-boot{0%{opacity:0;transform:scale(.85)}18%{opacity:1;transform:scale(1)}82%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(1.08)}}
.lb-logo{width:22%;height:auto;filter:drop-shadow(0 0 18px rgba(0,149,247,.65))}
.lb-spinner{position:relative;width:7%;aspect-ratio:1}
.lb-spinner i{position:absolute;left:50%;top:0;width:16%;height:16%;margin-left:-8%;border-radius:50%;background:#fff;transform-origin:50% 312%;animation:lb-spin 1.1s cubic-bezier(.5,.1,.5,.9) 3 both}
@keyframes lb-spin{0%{transform:rotate(0);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:rotate(360deg);opacity:0}}

.lb-wall{position:absolute;inset:0;background:radial-gradient(120% 90% at 70% 10%,#3b8cff 0%,#1659c7 38%,#0a2f7a 72%,#071b4a 100%);opacity:0;animation:lb-in .6s 3.15s ease-out both}
.lb-products{position:absolute;inset:9% 7% auto;display:grid;grid-template-columns:repeat(3,1fr);gap:7%;align-items:end;justify-items:center}
.lb-box{display:block;width:80%;opacity:0;animation:lb-pop .7s cubic-bezier(.2,1.5,.4,1) both}
@keyframes lb-pop{0%{opacity:0;transform:translateY(30px) scale(.4)}100%{opacity:1;transform:none}}
.lb-toast{position:absolute;left:50%;bottom:9%;display:flex;align-items:center;gap:7px;white-space:nowrap;font-weight:800;line-height:1.1;color:#fff;font-size:clamp(10px,2.7vw,15px);text-shadow:0 1px 2px rgba(0,0,0,.45);opacity:0;transform:translateX(-50%);animation:lb-toast .6s 4.2s ease-out both}
@keyframes lb-toast{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
.lb-check{position:relative;display:flex;flex-shrink:0;align-items:center;justify-content:center;width:clamp(18px,4vw,26px);height:clamp(18px,4vw,26px);border-radius:999px;background:#059669}
.lb-check svg{width:60%;height:60%}
.lb-pulse{position:absolute;inset:0;border-radius:999px;border:2px solid #34d399;opacity:0;animation:lb-pulse 1s 4.4s ease-out both}
@keyframes lb-pulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(2.6)}}

.lb-base{position:relative;margin-top:-1px;aspect-ratio:100/24}
.lb-deck{position:absolute;inset:0;clip-path:polygon(4.5% 0,95.5% 0,100% 100%,0 100%);background:linear-gradient(180deg,#c9d0da 0%,#eef1f5 14%,#e2e6ec 100%)}
.lb-keys{position:absolute;left:11%;right:11%;top:11%;height:50%;display:flex;flex-direction:column;gap:3.5%;clip-path:polygon(1.5% 0,98.5% 0,100% 100%,0 100%)}
.lb-keyrow{display:flex;flex:1;gap:.9%}
.lb-keyrow span{border-radius:2px;background:#2b3240}
.lb-pad{position:absolute;left:35%;width:30%;top:68%;height:24%;border-radius:4px;background:linear-gradient(180deg,#d0d5dd,#dde1e7);outline:1px solid rgba(0,0,0,.08)}
.lb-front{position:absolute;left:0;right:0;top:100%;height:5px;border-radius:0 0 10px 10px;background:linear-gradient(180deg,#c3cbd7,#9aa5b5);box-shadow:0 14px 24px -12px rgba(11,31,58,.55)}
@media (min-width:640px){.lb-front{height:7px;border-radius:0 0 14px 14px}}

@keyframes lb-in{from{opacity:0}to{opacity:1}}
@keyframes lb-settle{0%{transform:rotateX(10deg)}50%{transform:rotateX(6deg) translateY(-6px)}100%{transform:rotateX(10deg)}}

/* Motion turned off: jump straight to the finished, activated screen. */
@media (prefers-reduced-motion:reduce){
  .lb-stage *{animation-duration:.01ms!important;animation-delay:0s!important;animation-iteration-count:1!important}
}
`;
