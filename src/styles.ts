import { TYPE_ORDER } from './data';

const filterRules = TYPE_ORDER.map((t) => {
  const id = `#f-${t}`;
  return `body:has(${id}:target) .wash:not([data-types~="${t}"]){display:none}
body:has(${id}:target) .chip[href="${id}"]{background:var(--fg);color:var(--bg);border-color:var(--fg)}`;
}).join('\n');

export const CSS = `
@font-face{font-family:"Manrope";src:url(/fonts/manrope.woff2) format("woff2");font-weight:200 800;font-display:swap}
:root{
  --bg:#ffffff;--surface:#ffffff;--surface-warm:#f7f7f7;
  --fg:#222222;--fg-2:#3f3f3f;--muted:#6a6a6a;--meta:#6a6a6a;
  --border:#dddddd;--border-soft:#ebebeb;
  --accent:#d70466;--accent-on:#ffffff;--accent-hover:#b80357;--accent-active:#9e024b;
  --success:#008a05;--warn:#c47700;--danger:#c13515;
  --font-display:"Manrope",-apple-system,system-ui,"Helvetica Neue",Roboto,sans-serif;
  --font-body:"Manrope",-apple-system,system-ui,"Helvetica Neue",Roboto,sans-serif;
  --font-mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace;
  --text-xs:12px;--text-sm:14px;--text-base:16px;--text-lg:20px;--text-xl:22px;--text-2xl:28px;--text-3xl:44px;--text-4xl:56px;
  --leading-body:1.43;--leading-tight:1.2;--tracking-display:-0.02em;
  --space-1:4px;--space-2:8px;--space-3:12px;--space-4:16px;--space-5:20px;--space-6:24px;--space-8:32px;--space-12:48px;
  --section-y-desktop:64px;--section-y-tablet:48px;--section-y-phone:32px;
  --radius-sm:8px;--radius-md:14px;--radius-lg:20px;--radius-pill:9999px;
  --elev-flat:none;--elev-ring:0 0 0 1px var(--border);
  --elev-raised:rgba(0,0,0,.02) 0 0 0 1px,rgba(0,0,0,.04) 0 2px 6px 0,rgba(0,0,0,.1) 0 4px 8px 0;
  --focus-ring:0 0 0 2px var(--fg);
  --motion-fast:150ms;--motion-base:200ms;--ease-standard:cubic-bezier(.2,0,0,1);
  --container-max:1280px;--container-gutter-desktop:40px;--container-gutter-tablet:24px;--container-gutter-phone:16px;
  --ink:var(--fg);--ink2:var(--fg-2);--line:var(--border);--brand:var(--accent);--white:var(--bg);--foam:var(--surface-warm);--mist:var(--surface-warm);
  --r:var(--radius-md);--r-sm:var(--radius-sm);--shadow:var(--elev-raised);--shadow-lg:var(--elev-raised);
  --display:var(--font-display);--text:var(--font-body);--sun:var(--accent);--aqua:var(--accent);
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
body{margin:0;min-height:100dvh;display:flex;flex-direction:column;overflow-x:clip;font:500 var(--text-base)/var(--leading-body) var(--font-body);color:var(--fg);background:var(--bg);-webkit-font-smoothing:antialiased}
main{flex:1}
img,svg{max-width:100%;display:block}
a{color:var(--fg);text-underline-offset:3px;text-decoration-thickness:1.5px}
a:hover{color:var(--accent)}
:focus-visible{outline:2px solid var(--fg);outline-offset:2px;border-radius:var(--radius-sm)}
h1,h2,h3{font-family:var(--font-display);font-weight:700;letter-spacing:var(--tracking-display);line-height:var(--leading-tight);margin:0 0 .5em;text-wrap:balance;color:var(--fg)}
h1{font-size:clamp(2rem,6vw,3.5rem)}
h2{font-size:clamp(1.5rem,3.2vw,1.75rem)}
h3{font-size:1.25rem}
p{margin:0 0 1em;text-wrap:pretty}
.wrap{width:min(var(--container-max),100% - (var(--container-gutter-phone) * 2));margin-inline:auto}
.narrow{width:min(760px,100% - (var(--container-gutter-phone) * 2));margin-inline:auto}
@media (min-width:800px){.wrap,.narrow{width:min(var(--container-max),100% - (var(--container-gutter-tablet) * 2))}}
@media (min-width:1128px){.wrap{width:min(var(--container-max),100% - (var(--container-gutter-desktop) * 2))}}
.skip{position:absolute;left:-999px;top:0;background:var(--fg);color:var(--bg);padding:.6rem 1rem;z-index:100}
.skip:focus{left:.5rem;top:.5rem}
.eyebrow{font:600 var(--text-sm)/1.3 var(--font-body);letter-spacing:0;text-transform:none;color:var(--muted);margin-bottom:var(--space-3);display:block}
.eyebrow::before{content:none}

.preview{background:var(--surface-warm);color:var(--fg-2);font-size:var(--text-sm);line-height:1.4;text-align:center;padding:.55rem var(--container-gutter-phone);border-bottom:1px solid var(--border)}
.preview b{color:var(--fg);font-weight:700}
.preview span{display:none}

.hdr{position:sticky;top:0;z-index:50;background:var(--bg);border-bottom:1px solid var(--border)}
.hdr .wrap{display:flex;align-items:center;justify-content:space-between;min-height:72px;gap:var(--space-3);padding-block:var(--space-2)}
.logo{display:flex;align-items:center;gap:.55rem;min-width:0;font:700 1.15rem/1 var(--font-display);letter-spacing:var(--tracking-display);color:var(--fg);text-decoration:none}
.logo svg{width:32px;height:32px;flex:none}
.logo em{font-style:normal;color:var(--accent)}
.logo span{display:inline-block;white-space:nowrap}
.logo .short{display:none}
.nav{display:flex;align-items:center;gap:.15rem;flex:none}
.nav a:not(.btn){color:var(--fg);text-decoration:none;font-weight:500;font-size:var(--text-sm);padding:.55rem .75rem;border-radius:var(--radius-sm)}
.nav a:not(.btn):hover{background:var(--surface-warm);color:var(--fg)}
.nav a:not(.btn)[aria-current=page]{box-shadow:inset 0 -2px 0 var(--fg)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;min-height:44px;font:600 var(--text-sm)/1 var(--font-body);padding:.75rem 1.15rem;border-radius:var(--radius-sm);border:1px solid transparent;text-decoration:none;cursor:pointer;transition:background var(--motion-fast) var(--ease-standard),transform var(--motion-fast) var(--ease-standard);white-space:nowrap}
.btn svg{width:18px;height:18px;flex:none}
.btn:active{transform:scale(.96)}
.btn-primary{background:var(--accent);color:var(--accent-on)}
.btn-primary:hover{background:var(--accent-hover);color:var(--accent-on)}
.btn-brand{background:var(--accent);color:var(--accent-on)}
.btn-brand:hover{background:var(--accent-hover);color:var(--accent-on)}
.btn-sun{background:var(--accent);color:var(--accent-on)}
.btn-sun:hover{background:var(--accent-hover);color:var(--accent-on)}
.btn-ghost{background:var(--bg);color:var(--fg);border-color:var(--border)}
.btn-ghost:hover{border-color:var(--fg);color:var(--fg)}
.btn-sm{padding:.65rem .9rem;font-size:var(--text-sm);min-height:40px}
.btn[aria-disabled=true]{background:var(--surface-warm);color:var(--muted);border-color:var(--border);cursor:not-allowed;pointer-events:none}
.menu-toggle{display:none}
@media (max-width:760px){
  .nav a.opt{display:none}
  .hdr .wrap{min-height:64px}
  .logo{font-size:1.05rem}
  .logo svg{width:28px;height:28px}
}
@media (max-width:360px){
  .logo .full{display:none}
  .logo .short{display:inline}
  .nav .btn-sm{padding:.6rem .75rem}
}

.hero{background:var(--bg);padding:var(--section-y-phone) 0}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:var(--space-6);align-items:start}
.hero h1 em{font-style:normal}
.lede{font-size:1.125rem;color:var(--fg-2);max-width:40rem;line-height:1.5;font-weight:500}
.search{display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:.5rem;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-pill);padding:.35rem .35rem .35rem 1.1rem;box-shadow:var(--elev-raised);max-width:40rem;margin:1.5rem 0 1rem}
.search:focus-within{border-color:var(--fg);box-shadow:var(--focus-ring)}
.search svg{flex:none;width:20px;height:20px;color:var(--muted)}
.search input{flex:1;min-width:0;border:0;outline:0;font:500 1rem var(--font-body);color:var(--fg);background:transparent;padding:.7rem 0}
.search input::placeholder{color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:.5rem}
.chip{display:inline-flex;align-items:center;gap:.4rem;font:600 var(--text-sm)/1 var(--font-body);padding:.65rem .95rem;border-radius:var(--radius-pill);background:var(--bg);border:1px solid var(--border);color:var(--fg);text-decoration:none}
a.chip:hover{border-color:var(--fg);color:var(--fg)}
.chip i{display:none}
.hero-art{display:none}
@media (max-width:360px){
  .search{grid-template-columns:auto minmax(0,1fr);border-radius:var(--radius-lg);padding:.6rem}
  .search .btn{grid-column:1 / -1;width:100%}
}

section{padding:var(--section-y-phone) 0}
@media (min-width:800px){section,.hero{padding:var(--section-y-tablet) 0}}
@media (min-width:1128px){section,.hero{padding:var(--section-y-desktop) 0}}
.sec-head{display:flex;justify-content:space-between;align-items:end;gap:1rem;margin-bottom:var(--space-6);flex-wrap:wrap}
.sec-head p{color:var(--muted);margin:0;max-width:36rem}
.tint{background:var(--surface-warm);border-block:1px solid var(--border)}
.grid{display:grid;gap:var(--space-4)}
.g3{grid-template-columns:repeat(3,minmax(0,1fr))}
.g2{grid-template-columns:repeat(2,minmax(0,1fr))}
@media (max-width:900px){.g3{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.g3,.g2{grid-template-columns:1fr}}

.type-tile{position:relative;display:flex;flex-direction:column;gap:.35rem;padding:var(--space-5);border-radius:var(--radius-md);background:var(--bg);border:1px solid var(--border);text-decoration:none;color:var(--fg);box-shadow:var(--elev-flat)}
.type-tile:hover{border-color:var(--fg);color:var(--fg)}
.type-tile .ico{width:40px;height:40px;border-radius:50%;background:var(--surface-warm);display:grid;place-items:center;margin-bottom:.4rem;color:var(--fg)}
.type-tile .ico svg{width:22px;height:22px}
.type-tile h3{margin:0;font-size:1.05rem}
.type-tile p{margin:0;color:var(--muted);font-size:.95rem;line-height:1.5}
.type-tile .more{margin-top:.6rem;font-weight:600;font-size:.9rem;color:var(--fg);text-decoration:underline}

.city-tile{position:relative;display:flex;flex-direction:column;justify-content:flex-start;min-height:0;padding:var(--space-5);border-radius:var(--radius-md);color:var(--fg);text-decoration:none;overflow:hidden;background:var(--bg);border:1px solid var(--border)}
.city-tile:hover{border-color:var(--fg);color:var(--fg)}
.city-tile::before,.city-tile svg{display:none}
.city-tile h3{font-size:1.25rem;color:var(--fg);margin:0 0 .35rem}
.city-tile span{color:var(--muted);font-size:.95rem}
.city-tile .pill{position:static;display:inline-block;font:600 var(--text-xs)/1 var(--font-body);background:transparent;padding:0;border-radius:0;color:var(--muted);margin-bottom:.5rem}

.steps{counter-reset:s;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-4)}
.step{counter-increment:s;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:var(--space-5)}
.step::before{content:counter(s);display:grid;place-items:center;width:2rem;height:2rem;border-radius:50%;background:var(--fg);color:var(--bg);font:700 .9rem var(--font-display);margin-bottom:.9rem}
.step h3{margin-bottom:.3rem}.step p{margin:0;color:var(--muted);font-size:.97rem}
@media (max-width:760px){.steps{grid-template-columns:1fr}}

.owner-cta{position:relative;border-radius:var(--radius-lg);padding:clamp(1.5rem,4vw,2.5rem);background:var(--surface-warm);color:var(--fg);border:1px solid var(--border)}
.owner-cta::after{content:none}
.owner-cta h2{color:var(--fg);max-width:20ch}
.owner-cta p{color:var(--fg-2);max-width:36rem;font-size:1.05rem}
.owner-cta .row{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.25rem}
.owner-cta .btn-ghost{background:var(--bg);color:var(--fg);border-color:var(--border)}
.owner-cta .eyebrow{color:var(--muted)}

.page-head{background:var(--bg);border-bottom:1px solid var(--border);padding:clamp(1.5rem,4vw,2.75rem) 0}
.page-head h1{font-size:clamp(1.85rem,5vw,2.75rem);margin-bottom:.4em}
.crumbs{font-size:var(--text-sm);color:var(--muted);margin-bottom:1.1rem}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.35rem}
.crumbs li+li::before{content:"/";margin-right:.35rem;color:var(--border)}
.crumbs a{color:var(--muted)}.crumbs a:hover{color:var(--fg)}
.facts{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.25rem}
.head-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:1rem 3rem;align-items:start}
.head-grid .facts{flex-direction:column;margin:0}
@media (max-width:900px){.head-grid{grid-template-columns:1fr}.head-grid .facts{flex-direction:row}}
.fact{background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:.7rem 1rem;font-size:.9rem;color:var(--muted)}
.fact b{display:block;color:var(--fg);font:700 1rem var(--font-body)}

.filters{position:sticky;top:72px;z-index:20;background:var(--bg);border-bottom:1px solid var(--border);padding:.75rem 0}
.filters .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:2px}
.filters .chips::-webkit-scrollbar{display:none}
.filters .chip{flex:none}
.filters .lbl{font:600 .8rem var(--font-body);color:var(--muted);margin-right:.25rem;align-self:center;flex:none}
.anchor{position:relative;top:-140px;display:block;height:0;visibility:hidden}
body:not(:has(.anchor:target)) .chip[href="#f-all"],body:has(#f-all:target) .chip[href="#f-all"]{background:var(--fg);color:var(--bg);border-color:var(--fg)}
${filterRules}
@media (max-width:760px){.filters{top:64px}}

.layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:2.5rem;align-items:start;padding:2rem 0 4rem}
@media (max-width:980px){.layout{grid-template-columns:1fr}}
.list{display:grid;gap:1rem}
.wash{position:relative;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:1.25rem;display:grid;gap:.9rem}
.wash:hover{border-color:var(--fg)}
.wash.spons{border-color:var(--fg);background:var(--surface-warm)}
.wash .top{display:flex;justify-content:space-between;gap:1rem;align-items:start}
.wash h3{margin:0;font-size:1.2rem}
.wash h3 a{color:var(--fg);text-decoration:none}
.wash h3 a:hover{color:var(--accent);text-decoration:underline}
.where{color:var(--muted);font-size:.93rem;margin:.15rem 0 0}
.ex{flex:none;font:700 .7rem/1 var(--font-body);letter-spacing:.04em;text-transform:uppercase;color:var(--fg-2);background:var(--surface-warm);border:1px dashed var(--border);border-radius:var(--radius-pill);padding:.4rem .6rem;white-space:nowrap}
.spons-label{font:600 .8rem/1.35 var(--font-body);color:var(--fg);background:var(--surface-warm);border-radius:var(--radius-sm);padding:.5rem .7rem}
.meta{display:flex;flex-wrap:wrap;gap:.4rem .6rem;align-items:center}
.tag{font:600 .8rem/1 var(--font-body);padding:.45rem .7rem;border-radius:var(--radius-pill);background:var(--surface-warm);color:var(--fg);border:1px solid var(--border)}
.tag.mem{background:var(--surface-warm);border-color:var(--border);color:var(--success)}
.tag.nomem{background:var(--surface-warm);border-color:var(--border);color:var(--muted)}
.hrs{display:flex;align-items:center;gap:.4rem;font-size:.92rem;color:var(--fg-2)}
.hrs svg{width:16px;height:16px;color:var(--muted);flex:none}
.wash p.blurb{margin:0;color:var(--fg-2);font-size:.97rem}
.actions{display:flex;gap:.5rem;flex-wrap:wrap}
.side{position:sticky;top:150px;display:grid;gap:1rem}
@media (max-width:980px){.side{position:static}}
.card{background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:1.25rem}
.card h3{margin-bottom:.4rem}.card p{color:var(--fg-2);font-size:.95rem}
.card.dark{background:var(--fg);border-color:var(--fg);color:#f7f7f7}.card.dark h3{color:#fff}.card.dark p{color:#f7f7f7}
.disclose{font-size:.85rem;color:var(--muted);margin-top:1rem}

.prose{max-width:65ch}
.prose h2{margin-top:2.2em;font-size:clamp(1.35rem,3vw,1.75rem)}
.prose h3{margin-top:1.6em}
.prose ul,.prose ol{padding-left:1.25rem}.prose li{margin:.35em 0}
.prose table{width:100%;border-collapse:collapse;font-size:.95rem;margin:1.25rem 0;border:1px solid var(--border);border-radius:var(--radius-sm);display:block;overflow-x:auto;-webkit-overflow-scrolling:touch}
.prose th,.prose td{text-align:left;padding:.75rem .9rem;border-bottom:1px solid var(--border);vertical-align:top}
.prose th{background:var(--surface-warm);font-weight:700;white-space:normal}
.callout{background:var(--surface-warm);border:1px solid var(--border);border-radius:var(--radius-md);padding:1rem 1.25rem;margin:1.5rem 0}
.callout p:last-child{margin:0}
.faq details{border:1px solid var(--border);border-radius:var(--radius-md);padding:0 1.1rem;margin-bottom:.6rem;background:var(--bg)}
.faq details[open]{border-color:var(--fg)}
.faq summary{cursor:pointer;font:600 1.02rem var(--font-body);padding:1rem 0;list-style:none;display:flex;justify-content:space-between;gap:1rem}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font:500 1.5rem/1 var(--font-body);color:var(--fg)}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq p{color:var(--fg-2);padding-bottom:1rem;margin:0}
.calc{background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-lg);padding:1.4rem;margin:1.5rem 0;box-shadow:var(--elev-raised)}
.calc label{display:block;font-weight:600;font-size:.92rem;margin:.6rem 0 .2rem}
.calc input[type=number]{width:100%;font:500 1.05rem var(--font-body);padding:.7rem .9rem;border:1px solid var(--border);border-radius:var(--radius-sm)}
.calc input[type=number]:focus{border-color:var(--fg);outline:none;box-shadow:var(--focus-ring)}
.calc .out{margin-top:1rem;font:700 1.15rem/1.3 var(--font-display);background:var(--surface-warm);padding:1rem;border-radius:var(--radius-sm)}
.calc-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}
@media (max-width:600px){.calc-row{grid-template-columns:1fr}}

.plans{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem;align-items:stretch}
@media (max-width:900px){.plans{grid-template-columns:1fr}}
.plan{display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--radius-lg);padding:1.5rem;background:var(--bg)}
.plan.hot{border-color:var(--fg);box-shadow:var(--elev-raised);position:relative}
.plan .badge{position:absolute;top:-.8rem;left:1.5rem;background:var(--fg);color:var(--bg);font:700 .75rem var(--font-body);padding:.4rem .7rem;border-radius:var(--radius-pill)}
.plan h3{margin-bottom:.2rem}
.price{font:800 2.5rem/1 var(--font-display);letter-spacing:var(--tracking-display);margin:.6rem 0 .2rem}
.price small{font:500 1rem var(--font-body);color:var(--muted);letter-spacing:0}
.plan ul{list-style:none;padding:0;margin:1.25rem 0;display:grid;gap:.6rem;flex:1}
.plan li{display:flex;gap:.6rem;font-size:.97rem;line-height:1.4}
.plan li::before{content:"";flex:none;width:1.1rem;height:1.1rem;border-radius:50%;margin-top:.15rem;background:var(--fg)}
.soon{display:inline-block;font:600 .8rem var(--font-body);background:var(--surface-warm);color:var(--fg);border:1px solid var(--border);border-radius:var(--radius-pill);padding:.4rem .75rem}

.profile{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:2.5rem;padding:2rem 0 4rem;align-items:start}
@media (max-width:980px){.profile{grid-template-columns:1fr}}
.kv{display:grid;grid-template-columns:auto 1fr;gap:.55rem 1.25rem;font-size:.97rem;margin:0}
.kv dt{color:var(--muted)}.kv dd{margin:0;font-weight:550}
.svc{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;padding:0;margin:0 0 1.5rem}
.svc li{background:var(--surface-warm);border:1px solid var(--border);border-radius:var(--radius-pill);padding:.5rem .85rem;font-size:.92rem;font-weight:550}
.art{border-radius:var(--radius-lg);overflow:hidden;margin-bottom:1.5rem;background:var(--surface-warm)}
.art svg{width:100%;height:auto}

.log{position:relative;display:grid;gap:1.5rem;padding-left:1.75rem;border-left:2px solid var(--border);margin-left:.4rem}
.entry{position:relative;background:var(--bg);border:1px solid var(--border);border-radius:var(--radius-md);padding:1.25rem}
.entry::before{content:"";position:absolute;left:calc(-1.75rem - 7px);top:1.7rem;width:12px;height:12px;border-radius:50%;background:var(--fg);border:3px solid var(--bg);box-shadow:0 0 0 2px var(--fg)}
.entry time{font:700 .8rem var(--font-body);color:var(--muted);letter-spacing:.04em;text-transform:none}
.entry h3{margin:.3rem 0 .5rem}.entry p,.entry ul{margin:0 0 .6em;color:var(--fg-2);font-size:.98rem}.entry ul{padding-left:1.2rem}
.status{display:inline-block;font:700 .72rem var(--font-body);padding:.3rem .55rem;border-radius:var(--radius-pill);background:var(--surface-warm);color:var(--success);margin-left:.4rem;vertical-align:middle}
.status.next{background:var(--surface-warm);color:var(--fg)}

.ftr{background:var(--surface-warm);color:var(--fg-2);padding:3rem 0 2rem;margin-top:0;border-top:1px solid var(--border)}
.ftr .cols{display:grid;grid-template-columns:1.4fr repeat(3,minmax(0,1fr));gap:2rem}
@media (max-width:760px){.ftr .cols{grid-template-columns:1fr 1fr}.ftr .cols>:first-child{grid-column:1/-1}}
@media (max-width:420px){.ftr .cols{grid-template-columns:1fr}}
.ftr h2{font:700 .8rem var(--font-body);letter-spacing:.04em;text-transform:none;color:var(--fg);margin:0 0 .9rem}
.ftr ul{list-style:none;margin:0;padding:0;display:grid;gap:.5rem}
.ftr a{color:var(--fg-2);text-decoration:none;font-size:.95rem}.ftr a:hover{color:var(--fg);text-decoration:underline}
.ftr .logo{color:var(--fg);margin-bottom:.8rem}.ftr .logo em{color:var(--accent)}
.ftr p{font-size:.92rem;max-width:28rem}
.ftr .fine{border-top:1px solid var(--border);margin-top:2.5rem;padding-top:1.25rem;font-size:.85rem;color:var(--muted)}

.notfound{text-align:center;padding:4.5rem 0}
`;
