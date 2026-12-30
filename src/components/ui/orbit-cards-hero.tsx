"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { PORTFOLIO_DATA, type NavItem, type OrbitPanelContent } from "@/data/portfolio";

const DEFAULT_PORTRAIT =
  "https://cdn.21st.dev/video-assets/user_301d0tM3ttjC11Mt7h14MfjnxiI/b67bebc2-a070-486b-9ef5-9a4a3fbb885c.webp";

const TILE_M =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e5e1d8"/><stop offset="50%" stop-color="#cfc8bc"/><stop offset="100%" stop-color="#9e9589"/></linearGradient><radialGradient id="r1" cx="65%" cy="35%" r="55%"><stop offset="0%" stop-color="#ffffff" stop-opacity=".6"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient></defs><rect width="200" height="120" fill="url(#g1)"/><rect width="200" height="120" fill="url(#r1)"/></svg>`
  );

const TILE_N =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><defs><linearGradient id="g2" x1="0" y1="1" x2="1" y2="0"><stop offset="0%" stop-color="#2b2a27"/><stop offset="55%" stop-color="#6b675e"/><stop offset="100%" stop-color="#d8d4cb"/></linearGradient></defs><rect width="200" height="120" fill="url(#g2)"/></svg>`
  );

const TILE_H =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><defs><linearGradient id="g3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f3efe6"/><stop offset="50%" stop-color="#dfd7c8"/><stop offset="100%" stop-color="#bcb2a2"/></linearGradient></defs><rect width="200" height="120" fill="url(#g3)"/></svg>`
  );

const IMG = { m: TILE_M, n: TILE_N, h: TILE_H };

const AVATAR_COLORS = [
  ["#e8dfd5", "#4a443c", "AK"],
  ["#dce4e8", "#354652", "SR"],
  ["#e5dce8", "#4b3854", "MJ"],
  ["#dce8df", "#314d3a", "DP"],
];

function makeAvatarSvg(bg: string, fg: string, initials: string) {
  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${bg}"/><text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="600" fill="${fg}">${initials}</text></svg>`
    )
  );
}

const CARD_AVATARS = AVATAR_COLORS.slice(0, 3).map(([bg, fg, init]) =>
  makeAvatarSvg(bg, fg, init)
);
const TRUST_AVATARS = AVATAR_COLORS.map(([bg, fg, init]) =>
  makeAvatarSvg(bg, fg, init)
);

const CSS = `
:where(.oh .oh-stage, .oh .oh-stage *){box-sizing:border-box;margin:0;padding:0}
.oh{position:relative;width:100%;height:calc(981px * var(--oh-s,1));overflow:hidden;background:#fbfaf7}
.oh .oh-stage{position:absolute;left:0;top:0;width:1440px;height:981px;transform:scale(var(--oh-s,1));transform-origin:0 0;font-family:"Orbit Inter",Inter,system-ui,sans-serif;color:#111;-webkit-font-smoothing:antialiased;line-height:normal;letter-spacing:normal;text-align:left;font-weight:400}
:where(.oh .oh-stage a){color:inherit;text-decoration:none}
.oh .abs{position:absolute}

/* nav */
.oh .logo{left:84px;top:27px;display:flex;align-items:center;gap:9px;font-size:22px;font-weight:600;letter-spacing:-.035em;line-height:28px;cursor:pointer}
.oh .logo-mark{width:28px;height:28px;border-radius:50%;object-fit:cover;flex-shrink:0;box-shadow:0 2px 6px rgba(0,0,0,.14)}
.oh .logo sup{font-size:10px;font-weight:500;vertical-align:top;position:relative;top:-1px;margin-left:1px;line-height:inherit}
.oh .menu{left:50%;transform:translateX(-50%);top:26px;height:38px;border-radius:19px;background:#fbfaf7;box-shadow:inset 0 0 0 1px #ebe9e4,0 1px 2px rgba(0,0,0,.03);display:flex;align-items:center;gap:4px;padding:0 5px}
.oh .menu a{height:30px;padding:0 18px;border-radius:15px;display:grid;place-items:center;font-size:13.4px;font-weight:500;color:#1b1b1b;letter-spacing:-.01em;transition:background .25s,box-shadow .25s;white-space:nowrap}
.oh .menu a:hover{background:#f1efea}
.oh .menu a.on{background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.06),0 4px 10px -4px rgba(0,0,0,.08)}
.oh .app{left:1224px;top:26px;width:133px;height:38px;border-radius:19px;background:#151515;color:#fff;display:flex;align-items:center;justify-content:center;gap:7px;font-size:13.5px;font-weight:500;letter-spacing:-.01em;transition:transform .25s,background .25s}
.oh .app:hover{background:#242424}
.oh .app svg,.oh .btn svg{width:12px;height:12px;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.oh .app:hover svg{transform:translate(2px,-2px)}

/* headline */
.oh .h1{left:0;right:0;top:131px;text-align:center;font-family:"Orbit Newsreader",Newsreader,serif;color:#121212}
.oh .h1 .l1{display:block;font-weight:500;font-size:101.8px;line-height:88px;font-variation-settings:'opsz' 72;letter-spacing:-.077em;word-spacing:.09em;transform:translateX(-4.5px) scaleX(.935)}
.oh .h1 .l2{display:block;font-style:italic;font-weight:400;font-size:98.4px;line-height:88px;font-variation-settings:'opsz' 72;letter-spacing:-.072em;word-spacing:.09em;transform:translateX(2.5px) scaleX(.987)}
.oh .sub{left:0;right:0;top:325px;text-align:center;font-size:16.5px;line-height:21.5px;color:#8b8a87;letter-spacing:-.01em}
.oh .btn{top:392px;height:48px;border-radius:24px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15.5px;font-weight:500;letter-spacing:-.015em;cursor:pointer;transition:transform .25s,box-shadow .25s}
.oh .go{left:541px;width:184px;background:#141414;color:#fff;box-shadow:0 10px 24px -12px rgba(0,0,0,.5)}
.oh .go:hover svg{transform:translateX(3px)}
.oh .watch{left:740px;width:168px;background:#fdfcfa;box-shadow:inset 0 0 0 1px #ecebe7,0 6px 18px -12px rgba(0,0,0,.18)}
.oh .watch:hover{background:#fff}
.oh .watch i{width:21px;height:21px;border-radius:50%;background:#141414;display:grid;place-items:center}
.oh .watch i svg{width:8px;height:8px;margin-left:1.5px}

/* centre: portrait in orbit */
.oh .scene{left:0;top:0;width:1440px;height:981px;perspective:1980px;perspective-origin:907px 747px;pointer-events:none}
.oh .world{position:absolute;inset:0;transform-style:preserve-3d}
.oh .man{position:absolute;left:359px;top:462px;width:720px;height:537px;max-width:none;object-fit:contain;object-position:50% 100%;transform:translateZ(0)}
.oh .man.custom-mask{-webkit-mask-image:radial-gradient(ellipse 56% 74% at 50% 54%, #000 56%, transparent 94%);mask-image:radial-gradient(ellipse 56% 74% at 50% 54%, #000 56%, transparent 94%)}
.oh .ringwrap{position:absolute;left:729px;top:689px;width:0;height:0;transform-style:preserve-3d}
.oh .orb{position:absolute;left:0;top:0;transform-style:preserve-3d;transform:rotateX(15.7deg) rotateZ(-2.8deg)}
.oh .spin,.oh .pnl{position:absolute;left:0;top:0;transform-style:preserve-3d}
.oh .path{position:absolute;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(30,30,30,.15);clip-path:inset(0 0 50% 0)}
.oh .st{position:absolute;overflow:hidden;transition:opacity .5s}
.oh .pn{position:absolute;left:0;top:0;border-radius:14px;overflow:hidden}
.oh .pn.glass{background:linear-gradient(100deg,#efefed,#f8f8f7 42%,#e3e3e1);box-shadow:inset 0 0 0 1px #fff,inset 0 -14px 24px rgba(0,0,0,.04)}
.oh .pn.tile{background:#e8e5dd center/cover no-repeat;box-shadow:inset 0 0 0 1px rgba(255,255,255,.75)}
.oh .pn.drk{background:linear-gradient(105deg,#1d1d1d,#323232 62%,#4b4b4b);box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.oh .pn.drk b{color:#fff}
.oh .pn.drk small{color:#c9c8c3}
.oh .pn .ct{position:absolute;inset:0;transition:opacity .35s}
.oh .bk .pn .ct{opacity:0}
.oh .bk .pn,.oh .bk .pn.tile,.oh .bk .pn.drk{background:#ebebe9!important;box-shadow:none}
.oh .pn i{position:absolute;left:18px;top:50%;width:27px;height:27px;margin-top:-13.5px;border-radius:8px;display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.55)}
.oh .pn i svg{width:13px;height:13px}
.oh .pn b{position:absolute;left:54px;font-size:18px;font-weight:500;letter-spacing:-.025em;color:#191919;line-height:20px;white-space:nowrap}
.oh .pn small{position:absolute;left:54px;font-size:10.2px;color:#7d7c79;letter-spacing:-.005em;white-space:nowrap}
.oh .ic-g{background:linear-gradient(150deg,#e2fc94,#acdf40)}.oh .ic-p{background:linear-gradient(150deg,#d2c3ff,#9c84f4)}.oh .ic-o{background:linear-gradient(150deg,#ffc996,#ff964a)}.oh .ic-b{background:linear-gradient(150deg,#b9d4ff,#5e8ff0)}.oh .ic-k{background:linear-gradient(150deg,#ffc0d2,#ef6f98)}.oh .ic-t{background:linear-gradient(150deg,#a8f0de,#38c4a2)}
.oh .lines{left:0;top:0;width:1440px;height:981px;pointer-events:none;overflow:visible}
.oh .lines path{fill:none;stroke:#cfcdc8;stroke-width:1.1}
.oh .lines .pulse{stroke:#8f8d88;stroke-width:1.4;stroke-linecap:round;stroke-dasharray:26 600;animation:oh-pulse 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both}
.oh .lines .pulse.r{animation-delay:4.4s}

/* floating cards */
.oh .card{position:absolute;border-radius:24px;background:#fdfdfc;box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 0 0 1px rgba(0,0,0,.035),0 22px 40px -22px rgba(40,35,25,.28)}
.oh .cardL{left:110px;top:264px;width:201px;height:197px;transform:rotate(-6deg)}
.oh .cardR{left:1137px;top:366px;width:187px;height:185px;transform:rotate(8deg);border-radius:22px}
.oh .cardL .wave{position:absolute;left:30px;top:31px;width:33px;height:33px;border-radius:50%;background:#f0efec;display:flex;align-items:center;justify-content:center;gap:2.4px}
.oh .wave b{width:2px;border-radius:2px;background:#151515;animation:oh-eq 1.2s ease-in-out infinite}
.oh .wave b:nth-child(1){height:5px;animation-delay:-.2s}.oh .wave b:nth-child(2){height:11px;animation-delay:-.5s}.oh .wave b:nth-child(3){height:16px;animation-delay:-.1s}.oh .wave b:nth-child(4){height:11px;animation-delay:-.7s}.oh .wave b:nth-child(5){height:5px;animation-delay:-.35s}
.oh .card h4{position:absolute;font-size:17px;line-height:20px;font-weight:500;letter-spacing:-.025em;color:#151515}
.oh .card p{position:absolute;font-size:13.5px;line-height:17px;color:#8c8b88;letter-spacing:-.01em}
.oh .cardL h4{left:31px;top:83px;font-size:17.5px;line-height:20.5px}.oh .cardL p{left:31px;top:128px}
.oh .cardR h4{left:27px;top:81px;font-size:17.5px;line-height:20.5px}.oh .cardR p{left:25px;top:129px}
.oh .stack{position:absolute;left:30px;top:26px;display:flex}
.oh .stack i{width:30px;height:30px;border-radius:50%;background:#ccc center/cover;box-shadow:0 0 0 2px #fdfdfc;margin-right:-8px}
.oh .stack i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:17px;font-weight:300;color:#222;box-shadow:0 4px 12px -4px rgba(0,0,0,.18),0 0 0 2px #fdfdfc}

/* badge */
.oh .badge{left:1265px;top:165px;width:90px;height:90px}
.oh .badge .orb{width:90px;height:90px;animation:oh-spin 22s linear infinite}
.oh .badge text{font-family:"Orbit Inter",Inter,sans-serif;font-size:8.6px;font-weight:600;letter-spacing:.2em;fill:#232323}
.oh .badge .star{position:absolute;left:30.5px;top:30.5px;width:29px;height:29px}

/* corners */
.oh .tl-line{left:84px;top:731px;width:29px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .trusted{left:84px;top:747px;font-size:15.5px;line-height:19.5px;color:#8b8a87;letter-spacing:-.01em}
.oh .avs{left:84px;top:803px;display:flex}
.oh .avs i{width:32px;height:32px;border-radius:50%;background:#bbb center/cover;box-shadow:0 0 0 2.5px #fbfaf7;margin-right:-8px}
.oh .avs i.plus{background:#fff;display:grid;place-items:center;font-style:normal;font-size:20px;font-weight:300;color:#1d1d1d;box-shadow:0 6px 16px -6px rgba(0,0,0,.22),0 0 0 2.5px #fbfaf7}
.oh .br-star{left:1271px;top:771px;width:22px;height:24px}
.oh .br-line{left:1224px;top:814px;width:28px;height:2px;background:#d9d7d2;border-radius:1px}
.oh .calm{left:1270px;top:810px;font-size:16.2px;line-height:18.5px;color:#8b8a87;letter-spacing:-.01em}

/* mobile overrides (<768px) */
@media (max-width: 767px){
  .oh{height:auto!important;overflow-x:hidden;overflow-y:visible}
  .oh .oh-stage{display:none!important}
}

/* motion */
@keyframes oh-rise{from{opacity:0;translate:0 18px;filter:blur(12px)}to{opacity:1;translate:0 0;filter:blur(0)}}
@keyframes oh-drop{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
@keyframes oh-head{from{opacity:0;transform:translateY(70px) scale(.96);filter:blur(14px)}to{opacity:1;transform:none;filter:none}}
@keyframes oh-popL{from{opacity:0;transform:rotate(-16deg) translate(-30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(-6deg);filter:none}}
@keyframes oh-popR{from{opacity:0;transform:rotate(18deg) translate(30px,20px) scale(.86);filter:blur(8px)}to{opacity:1;transform:rotate(8deg);filter:none}}
@keyframes oh-floatA{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -9px;rotate:-1.2deg}}
@keyframes oh-floatB{0%,100%{translate:0 0;rotate:0deg}50%{translate:0 -8px;rotate:1.4deg}}
@keyframes oh-draw{from{stroke-dashoffset:var(--len)}to{stroke-dashoffset:0}}
@keyframes oh-pulse{0%{stroke-dashoffset:26;opacity:0}8%{opacity:1}55%{opacity:1}70%,100%{stroke-dashoffset:-330;opacity:0}}
@keyframes oh-spin{to{transform:rotate(360deg)}}
@keyframes oh-twinkle{0%,100%{transform:scale(1) rotate(0)}50%{transform:scale(.78) rotate(45deg)}}
@keyframes oh-eq{0%,100%{transform:scaleY(1)}50%{transform:scaleY(.45)}}
@keyframes oh-pop{from{opacity:0;transform:scale(.6)}to{opacity:1;transform:none}}
@keyframes oh-ringin{from{transform:translateY(60px) scale(.72)}to{transform:none}}
@keyframes oh-facein{from{opacity:0}to{opacity:1}}

.oh .in-nav{animation:oh-drop .8s cubic-bezier(.2,.8,.2,1) .1s both}
.oh .h1 .l1{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .25s both}
.oh .h1 .l2{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) .42s both}
.oh .sub{animation:oh-rise .9s cubic-bezier(.2,.8,.2,1) .62s both}
.oh .go{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .78s both}
.oh .watch{animation:oh-rise .8s cubic-bezier(.2,.8,.2,1) .86s both}
.oh .man{animation:oh-head 1.5s cubic-bezier(.2,.8,.2,1) .45s both}
.oh .ringwrap{animation:oh-ringin 1.8s cubic-bezier(.2,.8,.2,1) .7s both}
.oh .st,.oh .path{animation:oh-facein 1.2s ease .9s both}
.oh .cardL{animation:oh-popL 1.1s cubic-bezier(.2,1.25,.35,1) 1.05s both}
.oh .cardR{animation:oh-popR 1.1s cubic-bezier(.2,1.25,.35,1) 1.2s both}
.oh .cardL .float{animation:oh-floatA 6s ease-in-out 2.2s infinite}
.oh .cardR .float{animation:oh-floatB 6.8s ease-in-out 2.6s infinite}
.oh .float{position:absolute;inset:0;border-radius:inherit}
.oh .lines .base{stroke-dasharray:var(--len);animation:oh-draw 1.3s cubic-bezier(.5,0,.2,1) 1.5s both}
.oh .badge{animation:oh-pop .9s cubic-bezier(.2,1.3,.4,1) 1s both}
.oh .badge .star,.oh .br-star{animation:oh-twinkle 4s ease-in-out 2s infinite}
.oh .corner{animation:oh-rise 1s cubic-bezier(.2,.8,.2,1) 1.25s both}
.oh .avs i{animation:oh-pop .6s cubic-bezier(.2,1.4,.4,1) both}
.oh .avs i:nth-child(1){animation-delay:1.4s}.oh .avs i:nth-child(2){animation-delay:1.48s}.oh .avs i:nth-child(3){animation-delay:1.56s}.oh .avs i:nth-child(4){animation-delay:1.64s}.oh .avs i:nth-child(5){animation-delay:1.74s}

.oh.still *,.oh.still *::before{animation:none!important}
.oh.still .lines .pulse{display:none}
`;

const CHAT =
  '<svg viewBox="0 0 12 12"><path d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z" fill="#fff"/></svg>';

type Panel = [number, number, number, number, string, ((string | undefined)[] | string)?];

function buildPanels(cards: OrbitPanelContent[]): Panel[] {
  const c = (i: number, fallback: OrbitPanelContent) => cards[i] ?? fallback;
  const c0 = c(0, { iconClass: "ic-g", title: "UI/UX", caption: "Clarity, flow & delight." });
  const c1 = c(1, { iconClass: "ic-p", title: "Motion", caption: "Fluid micro-interactions." });
  const c2 = c(2, { iconClass: "ic-o", title: "Systems", caption: "Scalable design tokens." });
  const c3 = c(3, { iconClass: "ic-b", title: "Frontend", caption: "Next.js, React & 3D CSS." });
  const c4 = c(4, { iconClass: "ic-k", title: "Product", caption: "From 0 → 1 prototypes." });
  const c5 = c(5, { iconClass: "ic-t", title: "Craft", caption: "Obsessed with detail." });

  return [
    [-18.1, 33.5, -34.3, 84.2, "card", [c0.iconClass, c0.title, c0.caption, "h"]],
    [-4.9, 29.2, 102, 74.5, "card", [c1.iconClass, c1.title, c1.caption]],
    [47.3, 38.9, 43.6, 74.1, "card", [c2.iconClass, c2.title, c2.caption]],
    [-41.5, 29.6, 86.4, 89.7, "tile", ["m", "ic-o", "4× Podiums", "Hackathons & wins."]],
    [44.3, 29, 157.6, 75.6, "tile", ["h", "ic-b", "6+ Projects", "Civic, AI & SaaS."]],
    [-103.8, 26, -30, 88, "card", [c3.iconClass, c3.title, c3.caption]],
    [112.6, 26, -22, 86, "drk", ["ic-g", "0 → 1 Craft", "Idea to deploy."]],
    [-105.2, 26, 90.9, 73, "tile", ["h", "ic-t", "Indore, IN", "Builder & writer."]],
    [-132, 25, 72.5, 76, "card", ["ic-p", "Next.js 15", "React & TS."]],
    [115.5, 26, 120, 72, "card", [c4.iconClass, c4.title, c4.caption]],
    [150, 26, -30, 88, "card", [c5.iconClass, c5.title, c5.caption]],
    [178, 27, 70, 82, "tile", ["m", "ic-k", "Product UI", "Tactile systems."]],
    [-155, 25, -25, 84, "card", ["ic-b", "Open Code", "Scalable apps."]],
    [-178, 24, 150, 68, "card", ["ic-o", "Fast Ship", "Ready to scale."]],
  ];
}

function inner(k: string, x: Panel[5], W: string, H: number) {
  if (k === "card" && Array.isArray(x)) {
    const hz = x[3]
      ? `background:linear-gradient(90deg,rgba(251,251,250,.96) 38%,rgba(251,251,250,.3)),url(${IMG.h}) center/cover;`
      : "";
    return (
      `<div class="pn glass" style="width:${W}px;height:${H}px;${hz}">` +
      `<div class="ct"><i class="${x[0] ?? "ic-g"}">${CHAT}</i>` +
      `<b style="top:${H / 2 - 20}px">${x[1] ?? ""}</b>` +
      `<small style="top:${H / 2 + 4}px">${x[2] ?? ""}</small></div></div>`
    );
  }
  if (k === "tile" && Array.isArray(x)) {
    const tileKey = (x[0] ?? "m") as keyof typeof IMG;
    const bg = IMG[tileKey] ?? IMG.m;
    const pos = tileKey === "n" ? "70% 100%" : "50% 40%";
    return (
      `<div class="pn tile" style="width:${W}px;height:${H}px;background-image:linear-gradient(90deg,rgba(251,250,247,.94) 42%,rgba(251,250,247,.68)),url(${bg});background-position:${pos}">` +
      `<div class="ct"><i class="${x[1] ?? "ic-o"}">${CHAT}</i>` +
      `<b style="top:${H / 2 - 20}px">${x[2] ?? ""}</b>` +
      `<small style="top:${H / 2 + 4}px">${x[3] ?? ""}</small></div></div>`
    );
  }
  if (k === "drk" && Array.isArray(x)) {
    return (
      `<div class="pn drk" style="width:${W}px;height:${H}px">` +
      `<div class="ct"><i class="${x[0] ?? "ic-g"}">${CHAT}</i>` +
      `<b style="top:${H / 2 - 20}px">${x[1] ?? ""}</b>` +
      `<small style="top:${H / 2 + 4}px">${x[2] ?? ""}</small></div></div>`
    );
  }
  return `<div class="pn ${k}" style="width:${W}px;height:${H}px"></div>`;
}

const Arrow = ({ d }: { d: string }) => (
  <svg
    viewBox="0 0 12 12"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-3 shrink-0"
  >
    <path d={d} />
  </svg>
);

export interface OrbitHeroProps {
  brand?: string;
  navItems?: NavItem[];
  topCtaLabel?: string;
  topCtaHref?: string;
  titleLine1?: string;
  titleLine2?: string;
  subtitle?: string;
  primaryCta?: string;
  primaryCtaHref?: string;
  secondaryCta?: string;
  secondaryCtaHref?: string;
  portraitSrc?: string;
  badgeText?: string;
  orbitCards?: OrbitPanelContent[];
  leftCard?: {
    titleLine1: string;
    titleLine2: string;
    descriptionLine1: string;
    descriptionLine2: string;
  };
  rightCard?: {
    titleLine1: string;
    titleLine2: string;
    descriptionLine1: string;
    descriptionLine2: string;
  };
  bottomLeftTextLine1?: string;
  bottomLeftTextLine2?: string;
  bottomRightTextLine1?: string;
  bottomRightTextLine2?: string;
  ringSeconds?: number;
  className?: string;
}

export function OrbitHero({
  brand = PORTFOLIO_DATA.brand,
  navItems = PORTFOLIO_DATA.navItems,
  topCtaLabel = PORTFOLIO_DATA.topCta.label,
  topCtaHref = PORTFOLIO_DATA.topCta.href,
  titleLine1 = PORTFOLIO_DATA.titleLine1,
  titleLine2 = PORTFOLIO_DATA.titleLine2,
  subtitle = PORTFOLIO_DATA.subtitle,
  primaryCta = PORTFOLIO_DATA.primaryCta.label,
  primaryCtaHref = PORTFOLIO_DATA.primaryCta.href,
  secondaryCta = PORTFOLIO_DATA.secondaryCta.label,
  secondaryCtaHref = PORTFOLIO_DATA.secondaryCta.href,
  portraitSrc = PORTFOLIO_DATA.portraitSrc,
  badgeText = PORTFOLIO_DATA.badgeText,
  orbitCards = PORTFOLIO_DATA.orbitCards,
  leftCard = PORTFOLIO_DATA.leftCard,
  rightCard = PORTFOLIO_DATA.rightCard,
  bottomLeftTextLine1 = PORTFOLIO_DATA.bottomLeftTextLine1,
  bottomLeftTextLine2 = PORTFOLIO_DATA.bottomLeftTextLine2,
  bottomRightTextLine1 = PORTFOLIO_DATA.bottomRightTextLine1,
  bottomRightTextLine2 = PORTFOLIO_DATA.bottomRightTextLine2,
  ringSeconds = PORTFOLIO_DATA.ringSeconds,
  className,
}: OrbitHeroProps) {
  const root = useRef<HTMLElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const [activeNav, setActiveNav] = useState(
    () => navItems.find((n) => n.active)?.label ?? navItems[2]?.label ?? ""
  );
  const [imgSrc, setImgSrc] = useState(portraitSrc || DEFAULT_PORTRAIT);

  useLayoutEffect(() => {
    const el = root.current!;
    const ro = new ResizeObserver(([e]) =>
      el.style.setProperty("--oh-s", String(e.contentRect.width / 1440))
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const rootEl = root.current!,
      spin = spinRef.current!;
    if (navigator.webdriver || /[?&]still/.test(location.search))
      rootEl.classList.add("still");
    const R = 339,
      MAXSTEP = 3.4,
      SPEED = 360 / ringSeconds;
    spin.innerHTML = "";
    spin.parentNode!.querySelector(".path")?.remove();
    const path = document.createElement("div");
    path.className = "path";
    path.style.cssText = `width:${2 * (R + 3)}px;height:${2 * (R + 3)}px;left:${-(R + 3)}px;top:${-(R + 3)}px;transform:translateY(-52px) rotateX(90deg)`;
    spin.parentNode!.insertBefore(path, spin);

    const panelData = buildPanels(orbitCards);
    const panels = panelData.map((p) => {
      const phi = p[0],
        arc = p[1],
        y = p[2],
        H = p[3],
        k = p[4],
        n = Math.ceil(arc / MAXSTEP),
        d = arc / n,
        rad = Math.PI / 180,
        W = R * arc * rad,
        slice = W / n,
        chord = 2 * R * Math.sin((d * rad) / 2) + 1.2,
        el = document.createElement("div");
      let html = "";
      el.className = "pnl";
      for (let i = 0; i < n; i++) {
        const a = phi - arc / 2 + d * (i + 0.5);
        html += `<div class="st" style="width:${chord.toFixed(2)}px;height:${H}px;left:${(-chord / 2).toFixed(2)}px;top:${y - H / 2}px;transform:rotateY(${a.toFixed(3)}deg) translateZ(${(R * Math.cos((d * rad) / 2)).toFixed(2)}px)"><div style="position:absolute;top:0;left:${(-(i * slice) - (chord - slice) / 2).toFixed(2)}px">${inner(k, p[5], W.toFixed(1), H)}</div></div>`;
      }
      el.innerHTML = html;
      spin.appendChild(el);
      return { el, phi, back: null as boolean | null };
    });

    const place = (a: number) => {
      spin.style.transform = `rotateY(${a.toFixed(2)}deg)`;
      panels.forEach((p) => {
        const b = Math.cos(((p.phi + a) * Math.PI) / 180) < 0.02;
        if (b !== p.back) {
          p.back = b;
          p.el.classList.toggle("bk", b);
        }
      });
    };
    place(0);
    if (rootEl.classList.contains("still")) return () => path.remove();
    let raf = 0;
    const t0 = performance.now();
    const f = (now: number) => {
      place(((now - t0) / 1000) * SPEED);
      raf = requestAnimationFrame(f);
    };
    f(t0);
    return () => {
      cancelAnimationFrame(raf);
      path.remove();
    };
  }, [ringSeconds, orbitCards]);

  const sub = subtitle.split("\n");
  const isCustomPortrait = Boolean(
    portraitSrc &&
      imgSrc !== DEFAULT_PORTRAIT &&
      !imgSrc.toLowerCase().endsWith(".png")
  );

  const MOBILE_ICONS: Record<OrbitPanelContent["iconClass"], string> = {
    "ic-g": "linear-gradient(150deg,#e2fc94,#acdf40)",
    "ic-p": "linear-gradient(150deg,#d2c3ff,#9c84f4)",
    "ic-o": "linear-gradient(150deg,#ffc996,#ff964a)",
    "ic-b": "linear-gradient(150deg,#b9d4ff,#5e8ff0)",
    "ic-k": "linear-gradient(150deg,#ffc0d2,#ef6f98)",
    "ic-t": "linear-gradient(150deg,#a8f0de,#38c4a2)",
  };

  return (
    <section ref={root} className={"oh" + (className ? " " + className : "")}>
      <style>{CSS}</style>

      {/* Mobile-first responsive hero (<768px) */}
      <div className="block px-4 pt-5 pb-12 text-[#111] md:hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3">
          <a
            href="#top"
            className="flex items-center gap-2 text-[21px] font-semibold tracking-[-0.035em]"
          >
            <img
              src="/images/vatsal-logo.png"
              alt="Vatsal logo"
              className="size-7 shrink-0 rounded-full object-cover shadow-sm"
            />
            <span>
              {brand}
              <sup className="ml-0.5 text-[10px] font-medium">°</sup>
            </span>
          </a>

          <a
            href={topCtaHref}
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#151515] px-4 text-[13px] font-medium text-white shadow-sm active:scale-[0.98]"
          >
            {topCtaLabel}
            <Arrow d="M3 9L9 3M4 3h5v5" />
          </a>
        </div>

        {/* Scrollable / compact nav pills */}
        <nav
          aria-label="Primary navigation"
          className="mt-4 flex items-center justify-between gap-1 rounded-full bg-[#fbfaf7] p-1 shadow-[inset_0_0_0_1px_#ebe9e4,0_1px_2px_rgba(0,0,0,0.03)]"
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setActiveNav(item.label)}
              className={`flex-1 rounded-full px-1.5 py-1.5 text-center text-[11.5px] font-medium tracking-[-0.01em] transition-colors sm:text-[13px] ${
                activeNav === item.label
                  ? "bg-white text-[#111] shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_-4px_rgba(0,0,0,0.08)]"
                  : "text-[#4a4946]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Editorial Headline */}
        <div className="mt-8 text-center">
          <h1
            className="text-[#121212]"
            style={{ fontFamily: '"Orbit Newsreader", Newsreader, serif' }}
          >
            <span className="block text-[clamp(2.55rem,11.5vw,3.5rem)] leading-[0.95] font-medium tracking-[-0.055em]">
              {titleLine1}
            </span>
            <span className="mt-1 block text-[clamp(2.45rem,11vw,3.35rem)] leading-[0.95] font-normal italic tracking-[-0.05em]">
              {titleLine2}
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-sm text-[14.5px] leading-[1.45] text-[#7c7b78]">
            {sub.map((l, i) => (
              <span key={i}>
                {i > 0 && " "}
                {l}
              </span>
            ))}
          </p>

          {/* Primary CTAs */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={primaryCtaHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#141414] px-5 text-[14px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.5)] active:scale-[0.98]"
            >
              {primaryCta}
              <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
            </a>
            <a
              href={secondaryCtaHref}
              className="inline-flex h-11 items-center justify-center gap-2.5 rounded-full bg-[#fdfcfa] px-5 text-[14px] font-medium text-[#151515] shadow-[inset_0_0_0_1px_#ecebe7,0_6px_18px_-12px_rgba(0,0,0,0.18)] active:scale-[0.98]"
            >
              <span className="grid size-5 place-items-center rounded-full bg-[#141414]">
                <svg viewBox="0 0 8 8" className="ml-0.5 size-2">
                  <path d="M1 .6v6.8L7 4z" fill="#fff" />
                </svg>
              </span>
              {secondaryCta}
            </a>
          </div>
        </div>

        {/* Portrait with subtle orbit arc */}
        <div className="relative mx-auto mt-7 flex w-full max-w-[320px] flex-col items-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-8 h-48 rounded-full border border-[#1e1e1e]/15"
          />
          <img
            src={imgSrc}
            alt={`${brand} portrait`}
            onError={() => setImgSrc(DEFAULT_PORTRAIT)}
            className={`relative z-10 h-[250px] w-auto object-contain object-bottom ${
              isCustomPortrait
                ? "[mask-image:radial-gradient(ellipse_62%_78%_at_50%_52%,#000_58%,transparent_96%)]"
                : ""
            }`}
          />
        </div>

        {/* Orbit Skill Cards Grid */}
        <div className="mt-2 grid grid-cols-2 gap-2.5">
          {orbitCards.map((card) => (
            <div
              key={card.title}
              className="flex items-center gap-2.5 rounded-2xl bg-[#fdfdfc] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(0,0,0,0.045),0_10px_24px_-16px_rgba(40,35,25,0.22)]"
            >
              <span
                className="grid size-7 shrink-0 place-items-center rounded-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.55)]"
                style={{ background: MOBILE_ICONS[card.iconClass] }}
              >
                <svg viewBox="0 0 12 12" className="size-3.5">
                  <path
                    d="M6 1.3C3.2 1.3 1.2 3.1 1.2 5.4c0 1.2.6 2.3 1.6 3l-.4 2 2.1-1.1c.5.1 1 .2 1.5.2 2.8 0 4.8-1.8 4.8-4.1S8.8 1.3 6 1.3z"
                    fill="#fff"
                  />
                </svg>
              </span>
              <div className="min-w-0">
                <div className="truncate text-[14px] font-medium tracking-[-0.02em] text-[#191919]">
                  {card.title}
                </div>
                <div className="truncate text-[10.5px] text-[#7d7c79]">
                  {card.caption}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Signature Twin Cards */}
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-[#fdfdfc] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(0,0,0,0.04),0_14px_28px_-20px_rgba(40,35,25,0.24)]">
            <div className="text-[14.5px] leading-[1.2] font-medium tracking-[-0.02em] text-[#151515]">
              {leftCard.titleLine1}
              <br />
              {leftCard.titleLine2}
            </div>
            <p className="mt-2 text-[11.5px] leading-[1.35] text-[#8c8b88]">
              {leftCard.descriptionLine1} {leftCard.descriptionLine2}
            </p>
          </div>
          <div className="rounded-2xl bg-[#fdfdfc] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(0,0,0,0.04),0_14px_28px_-20px_rgba(40,35,25,0.24)]">
            <div className="text-[14.5px] leading-[1.2] font-medium tracking-[-0.02em] text-[#151515]">
              {rightCard.titleLine1}
              <br />
              {rightCard.titleLine2}
            </div>
            <p className="mt-2 text-[11.5px] leading-[1.35] text-[#8c8b88]">
              {rightCard.descriptionLine1} {rightCard.descriptionLine2}
            </p>
          </div>
        </div>

        {/* Bottom signature line */}
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#e6e4de] pt-4 text-[12px] leading-snug text-[#8b8a87]">
          <span>
            {bottomLeftTextLine1} {bottomLeftTextLine2}
          </span>
          <span className="shrink-0 text-right">
            {bottomRightTextLine1} {bottomRightTextLine2}
          </span>
        </div>
      </div>

      {/* Desktop 3D Orbit Stage (md+) */}
      <div className="oh-stage">
        <a href="#top" className="abs logo in-nav">
          <img
            src="/images/vatsal-logo.png"
            alt="Vatsal logo"
            className="logo-mark"
          />
          <span>
            {brand}
            <sup>°</sup>
          </span>
        </a>

        <nav className="abs menu in-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeNav === item.label ? "on" : undefined}
              onClick={() => setActiveNav(item.label)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href={topCtaHref} className="abs app in-nav">
          {topCtaLabel} <Arrow d="M3 9L9 3M4 3h5v5" />
        </a>

        <h1 className="abs h1">
          <span className="l1">{titleLine1}</span>
          <span className="l2">{titleLine2}</span>
        </h1>
        <p className="abs sub">
          {sub.map((l, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {l}
            </span>
          ))}
        </p>

        <a href={primaryCtaHref} className="abs btn go">
          {primaryCta} <Arrow d="M1.5 6h9M7 2.5L10.5 6 7 9.5" />
        </a>
        <a href={secondaryCtaHref} className="abs btn watch">
          <i>
            <svg viewBox="0 0 8 8">
              <path d="M1 .6v6.8L7 4z" fill="#fff" />
            </svg>
          </i>
          {secondaryCta}
        </a>

        <svg className="abs lines" viewBox="0 0 1440 981">
          <path
            className="base"
            style={{ "--len": "240" } as CSSProperties}
            d="M219 446C219 520 262 598 420 612"
          />
          <path
            className="base"
            style={{ "--len": "230" } as CSSProperties}
            d="M1216 548C1214 604 1176 646 1016 662"
          />
          <path className="pulse" d="M219 446C219 520 262 598 420 612" />
          <path className="pulse r" d="M1216 548C1214 604 1176 646 1016 662" />
        </svg>

        <div className="abs scene">
          <div className="world">
            <img
              className={`man${isCustomPortrait ? " custom-mask" : ""}`}
              src={imgSrc}
              alt={`${brand} portrait`}
              onError={() => setImgSrc(DEFAULT_PORTRAIT)}
            />
            <div className="ringwrap">
              <div className="orb">
                <div className="spin" ref={spinRef} />
              </div>
            </div>
          </div>
        </div>

        <div className="card cardL">
          <div
            className="float card"
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "none",
              background: "transparent",
            }}
          >
            <span className="wave">
              <b />
              <b />
              <b />
              <b />
              <b />
            </span>
            <h4>
              {leftCard.titleLine1}
              <br />
              {leftCard.titleLine2}
            </h4>
            <p>
              {leftCard.descriptionLine1}
              <br />
              {leftCard.descriptionLine2}
            </p>
          </div>
        </div>

        <div className="card cardR">
          <div
            className="float card"
            style={{
              position: "absolute",
              inset: 0,
              boxShadow: "none",
              background: "transparent",
            }}
          >
            <span className="stack">
              {CARD_AVATARS.map((a, idx) => (
                <i key={idx} style={{ backgroundImage: `url(${a})` }} />
              ))}
              <i className="plus">+</i>
            </span>
            <h4>
              {rightCard.titleLine1}
              <br />
              {rightCard.titleLine2}
            </h4>
            <p>
              {rightCard.descriptionLine1}
              <br />
              {rightCard.descriptionLine2}
            </p>
          </div>
        </div>

        <div className="abs badge">
          <svg className="orb" viewBox="0 0 90 90">
            <defs>
              <path
                id="oh-circ"
                d="M45 45m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0"
              />
            </defs>
            <text>
              <textPath href="#oh-circ" startOffset="0" textLength="222">
                {badgeText}
              </textPath>
            </text>
          </svg>
          <svg className="star" viewBox="-15 -15 30 30">
            <path
              d="M0-15C1-4 3-1.6 13 0C3 1.6 1 4 0 15C-1 4-3 1.6-13 0C-3-1.6-1-4 0-15Z"
              fill="#141414"
            />
          </svg>
        </div>

        <span className="abs tl-line corner" />
        <p className="abs trusted corner">
          {bottomLeftTextLine1}
          <br />
          {bottomLeftTextLine2}
        </p>
        <div className="abs avs">
          {TRUST_AVATARS.map((a, idx) => (
            <i key={idx} style={{ backgroundImage: `url(${a})` }} />
          ))}
          <i className="plus">+</i>
        </div>

        <svg className="abs br-star" viewBox="-11 -12 22 24">
          <path
            d="M0-12C.8-3.2 2.4-1.2 10 0C2.4 1.2.8 3.2 0 12C-.8 3.2-2.4 1.2-10 0C-2.4-1.2-.8-3.2 0-12Z"
            fill="#141414"
          />
        </svg>
        <span className="abs br-line corner" />
        <p className="abs calm corner">
          {bottomRightTextLine1}
          <br />
          {bottomRightTextLine2}
        </p>
      </div>
    </section>
  );
}

export default OrbitHero;
