import React from "react";

/**
 * Lightweight brand splash (first entry per session only).
 *
 * Server-rendered as the first element inside <body> with inline critical
 * CSS, so it paints with the first paint and never waits for hydration.
 * The whole lifecycle is CSS keyframes (transform/opacity only): the logo
 * rises in with a soft settle while a warm glow breathes behind it and one
 * brand-red ring pulses outward, then the cover fades away by ~0.95s even
 * with JavaScript disabled.
 *
 * A tiny inline script (rendered before the splash markup) enforces the
 * once-per-session rule: if `cev_splash_seen` is already set it flags
 * <html> so CSS hides the splash before it can flash; otherwise it sets
 * the flag, wires instant tap-to-dismiss, and removes the node at ~1.15s.
 */

const SKIP_LABELS: Record<string, string> = {
  tr: "Atlamak için dokunun",
  en: "Tap to skip",
  ar: "اضغط للتخطي",
  fa: "برای رد شدن ضربه بزنید",
  fr: "Touchez pour passer",
  ru: "Нажмите, чтобы пропустить",
  de: "Tippen, um zu überspringen",
  it: "Tocca per saltare",
  es: "Toca para saltar",
  zh: "点击跳过",
};

const SPLASH_SCRIPT = `(function(){try{
var seen=false;
try{seen=!!sessionStorage.getItem("cev_splash_seen");}catch(e){}
if(seen){document.documentElement.classList.add("cev-splash-seen");return;}
try{sessionStorage.setItem("cev_splash_seen","1");}catch(e){}
document.addEventListener("click",function(){var s=document.getElementById("cev-splash");if(s){s.classList.add("cev-splash-off");}},{capture:true});
setTimeout(function(){var s=document.getElementById("cev-splash");if(s&&s.parentNode){s.parentNode.removeChild(s);}},1150);
}catch(e){}})();`;

const SPLASH_CSS = `
#cev-splash{position:fixed;inset:0;z-index:99999999;display:grid;place-items:center;background:#fdfcf7;overflow:hidden;cursor:pointer;pointer-events:auto;animation:cev-life 0.95s ease forwards}
html.cev-splash-seen #cev-splash{display:none!important}
#cev-splash.cev-splash-off{opacity:0!important;visibility:hidden!important;pointer-events:none!important;transition:opacity .18s ease,visibility .18s ease}
.cev-stage{position:relative;width:min(78vw,420px);aspect-ratio:1/1;display:grid;place-items:center}
.cev-stage::before{content:"";position:absolute;inset:-7%;border-radius:50%;background:radial-gradient(circle,rgba(198,76,50,.20) 0%,rgba(168,104,59,.09) 45%,rgba(253,252,247,0) 70%);opacity:0;animation:cev-glow 0.95s ease-out forwards}
.cev-stage::after{content:"";position:absolute;inset:-3.5%;border-radius:50%;border:2px solid rgba(198,76,50,.5);opacity:0;animation:cev-ring 0.95s cubic-bezier(.2,.6,.3,1) forwards}
.cev-logo{position:relative;z-index:1;width:100%;height:auto;display:block;animation:cev-logo 0.95s cubic-bezier(.22,.9,.32,1) forwards}
.cev-skip{position:absolute;left:50%;bottom:calc(26px + env(safe-area-inset-bottom));transform:translateX(-50%);padding:9px 18px;border-radius:999px;background:rgba(122,90,58,.08);color:rgba(110,78,48,.85);font-family:system-ui,-apple-system,"Segoe UI",sans-serif;font-size:13.5px;letter-spacing:.01em;white-space:nowrap;opacity:0;animation:cev-skip-in .45s ease .5s forwards}
@keyframes cev-logo{0%{transform:translateY(26px) scale(.92)}38%{transform:translateY(0) scale(1.015)}58%{transform:translateY(0) scale(1)}100%{transform:translateY(0) scale(1)}}
@keyframes cev-glow{0%{opacity:0;transform:scale(.78)}45%{opacity:1;transform:scale(1)}100%{opacity:.8;transform:scale(1.05)}}
@keyframes cev-ring{0%{opacity:0;transform:scale(.84)}30%{opacity:.75}100%{opacity:0;transform:scale(1.1)}}
@keyframes cev-skip-in{from{opacity:0;transform:translate(-50%,8px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes cev-life{0%,76%{opacity:1;visibility:visible}100%{opacity:0;visibility:hidden}}
@media (prefers-reduced-motion: reduce){#cev-splash{animation-duration:.35s}.cev-logo{animation:none;opacity:1}.cev-stage::before,.cev-stage::after{animation:none}.cev-skip{animation:none;opacity:1}}
`;

export default function BrandSplash({ lang }: { lang: string }) {
  const skipLabel = SKIP_LABELS[lang] || SKIP_LABELS.en;
  return (
    <>
      <link rel="preload" as="image" href="/splash/logo-splash.webp" fetchPriority="high" />
      <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
      <style dangerouslySetInnerHTML={{ __html: SPLASH_CSS }} />
      <div id="cev-splash" role="presentation" aria-hidden="true">
        <div className="cev-stage">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="cev-logo"
            src="/splash/logo-splash.webp"
            alt="Cihangir Ev Yemekleri & Pide"
            width={560}
            height={560}
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="cev-skip">✕ {skipLabel}</div>
      </div>
    </>
  );
}
