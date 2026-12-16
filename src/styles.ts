import { TYPE_ORDER } from './data';

const filterRules = TYPE_ORDER.map((t) => {
  const id = `#f-${t}`;
  return `body:has(${id}:target) .wash:not([data-types~="${t}"]){display:none}
body:has(${id}:target) .chip[href="${id}"]{background:var(--ink);color:#fff;border-color:var(--ink)}`;
}).join('\n');

export const CSS = `
@font-face{font-family:"Bricolage";src:url(/fonts/display.woff2) format("woff2");font-weight:200 800;font-display:swap}
@font-face{font-family:"InterV";src:url(/fonts/text.woff2) format("woff2");font-weight:100 900;font-display:swap}
:root{
  --ink:#0B2239;--ink2:#2F4660;--muted:#51677E;--brand:#086E7D;--brand-2:#0A8FA3;--aqua:#14C2D6;--sun:#FFCB2E;
  --foam:#EEF9FA;--mist:#F6FBFC;--line:#D6E6EA;--white:#fff;--coral:#9A2A16;--coral-bg:#FFF0EA;
  --r:20px;--r-sm:12px;--shadow:0 1px 2px rgba(11,34,57,.06),0 8px 24px -8px rgba(11,34,57,.12);
  --shadow-lg:0 2px 4px rgba(11,34,57,.06),0 24px 48px -16px rgba(11,34,57,.22);
  --display:"Bricolage",ui-rounded,"SF Pro Rounded",system-ui,sans-serif;
  --text:"InterV",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
}
*{box-sizing:border-box}
html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{animation:none!important;transition:none!important}}
body{margin:0;overflow-x:clip;font:400 1.0625rem/1.6 var(--text);color:var(--ink);background:var(--white);-webkit-font-smoothing:antialiased}
img,svg{max-width:100%;display:block}
a{color:var(--brand);text-underline-offset:3px;text-decoration-thickness:1.5px}
a:hover{color:var(--ink)}
:focus-visible{outline:3px solid var(--ink);outline-offset:3px;border-radius:6px}
h1,h2,h3{font-family:var(--display);font-weight:700;letter-spacing:-.025em;line-height:1.08;margin:0 0 .5em;text-wrap:balance}
h1{font-size:clamp(2.35rem,6.2vw,4.25rem);font-weight:800;letter-spacing:-.035em}
h2{font-size:clamp(1.65rem,3.6vw,2.4rem)}
h3{font-size:1.25rem;letter-spacing:-.015em}
p{margin:0 0 1em;text-wrap:pretty}
.wrap{width:min(1180px,100% - 2.5rem);margin-inline:auto}
.narrow{width:min(760px,100% - 2.5rem);margin-inline:auto}
.skip{position:absolute;left:-999px;top:0;background:var(--ink);color:#fff;padding:.6rem 1rem;z-index:100}
.skip:focus{left:.5rem;top:.5rem}
.eyebrow{font:700 .8125rem/1 var(--text);letter-spacing:.08em;text-transform:uppercase;color:var(--brand);margin-bottom:.9rem;display:flex;gap:.5rem;align-items:center}
.eyebrow::before{content:"";width:.5rem;height:.5rem;border-radius:50%;background:var(--aqua);box-shadow:0 0 0 4px rgba(20,194,214,.2)}

/* preview banner */
.preview{background:var(--ink);color:#E8F4F7;font-size:.8125rem;line-height:1.4;text-align:center;padding:.55rem 1rem}
.preview b{color:var(--sun);font-weight:700}
.preview span{display:inline-block;width:.5rem;height:.5rem;background:var(--sun);border-radius:50%;margin-right:.5rem;vertical-align:middle}

/* header */
.hdr{position:sticky;top:0;z-index:50;background:rgba(255,255,255,.82);backdrop-filter:saturate(1.6) blur(14px);-webkit-backdrop-filter:saturate(1.6) blur(14px);border-bottom:1px solid rgba(214,230,234,.8)}
.hdr .wrap{display:flex;align-items:center;justify-content:space-between;height:68px;gap:1rem}
.logo{display:flex;align-items:center;gap:.6rem;font:800 1.3rem/1 var(--display);letter-spacing:-.03em;color:var(--ink);text-decoration:none}
.logo svg{width:32px;height:32px}
.logo em{font-style:normal;color:var(--brand)}
.logo span{display:inline-block}
.nav{display:flex;align-items:center;gap:.25rem}
.nav a:not(.btn){color:var(--ink2);text-decoration:none;font-weight:550;font-size:.95rem;padding:.55rem .85rem;border-radius:999px}
.nav a:not(.btn):hover{background:var(--foam);color:var(--ink)}
.nav a:not(.btn)[aria-current=page]{background:var(--foam);color:var(--ink)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;font:650 .95rem/1 var(--text);padding:.85rem 1.25rem;border-radius:999px;border:1.5px solid transparent;text-decoration:none;cursor:pointer;transition:transform .15s,box-shadow .2s,background .2s;white-space:nowrap}
.btn svg{width:18px;height:18px;flex:none}
.btn:active{transform:scale(.97)}
.btn-primary{background:var(--ink);color:#fff}
.btn-primary:hover{background:#12385c;color:#fff;box-shadow:0 8px 20px -6px rgba(11,34,57,.5);transform:translateY(-1px)}
.btn-brand{background:var(--brand);color:#fff}
.btn-brand:hover{background:#06596a;color:#fff;transform:translateY(-1px)}
.btn-sun{background:var(--sun);color:var(--ink)}
.btn-sun:hover{background:#ffd75e;color:var(--ink);transform:translateY(-1px)}
.btn-ghost{background:#fff;color:var(--ink);border-color:var(--line)}
.btn-ghost:hover{border-color:var(--ink);color:var(--ink)}
.btn-sm{padding:.7rem 1rem;font-size:.9rem}
.btn[aria-disabled=true]{opacity:.65;cursor:not-allowed;pointer-events:none}
.menu-toggle{display:none}
@media (max-width:760px){
  .nav a.opt{display:none}
  .hdr .wrap{height:60px}
}

/* hero */
.hero{position:relative;overflow:hidden;background:
  radial-gradient(900px 500px at 85% -10%,rgba(20,194,214,.28),transparent 60%),
  radial-gradient(700px 400px at -10% 20%,rgba(255,203,46,.22),transparent 60%),
  linear-gradient(180deg,#F2FBFC,#fff 92%)}
.hero .wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:2rem;align-items:center;padding:clamp(2.5rem,7vw,5.5rem) 0 clamp(2.5rem,6vw,4.5rem)}
.hero h1 em{font-style:normal;background:linear-gradient(transparent 62%,var(--sun) 62%,var(--sun) 92%,transparent 92%);padding:0 .08em}
.lede{font-size:clamp(1.1rem,2vw,1.3rem);color:var(--ink2);max-width:34rem;line-height:1.5}
.search{display:flex;align-items:center;gap:.5rem;background:#fff;border:1.5px solid var(--line);border-radius:999px;padding:.4rem .4rem .4rem 1.25rem;box-shadow:var(--shadow-lg);max-width:34rem;margin:1.75rem 0 1rem;transition:border-color .2s,box-shadow .2s}
.search:focus-within{border-color:var(--brand);box-shadow:0 0 0 4px rgba(10,143,163,.18),var(--shadow-lg)}
.search svg{flex:none;width:20px;height:20px;color:var(--muted)}
.search input{flex:1;min-width:0;border:0;outline:0;font:500 1.05rem var(--text);color:var(--ink);background:transparent;padding:.7rem 0}
.search input::placeholder{color:var(--muted)}
.chips{display:flex;flex-wrap:wrap;gap:.5rem}
.chip{display:inline-flex;align-items:center;gap:.4rem;font:600 .875rem/1 var(--text);padding:.6rem .95rem;border-radius:999px;background:#fff;border:1.5px solid var(--line);color:var(--ink);text-decoration:none;transition:border-color .15s,background .15s}
a.chip:hover{border-color:var(--ink);color:var(--ink)}
.chip i{width:.55rem;height:.55rem;border-radius:50%;background:var(--aqua)}
.hero-art{position:relative}
.hero-art svg{width:100%;height:auto;filter:drop-shadow(0 30px 40px rgba(11,34,57,.18))}
.bub{animation:float 7s ease-in-out infinite;transform-origin:center}
.bub:nth-of-type(2n){animation-duration:9s;animation-delay:-3s}
.bub:nth-of-type(3n){animation-duration:11s;animation-delay:-6s}
@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}
.drop{animation:fall 1.8s linear infinite}
.drop:nth-of-type(2n){animation-delay:-.6s}.drop:nth-of-type(3n){animation-delay:-1.1s}
@keyframes fall{0%{transform:translateY(-10px);opacity:0}20%{opacity:1}100%{transform:translateY(60px);opacity:0}}
.stats{display:flex;gap:2rem;flex-wrap:wrap;margin-top:1.75rem;color:var(--ink2);font-size:.95rem}
.stats b{display:block;font:800 1.6rem/1.1 var(--display);color:var(--ink)}
@media (max-width:900px){
  .hero .wrap{grid-template-columns:minmax(0,1fr)}
  .hero-art{max-width:420px;margin:0 auto;width:78%}
}
@media (max-width:480px){.search{padding-left:1rem}.search .btn{padding:.85rem 1rem}.search input{font-size:1rem}.hero-art{width:88%}}

/* sections */
section{padding:clamp(3rem,7vw,5.5rem) 0}
.sec-head{display:flex;justify-content:space-between;align-items:end;gap:1rem;margin-bottom:2rem;flex-wrap:wrap}
.sec-head p{color:var(--muted);margin:0;max-width:36rem}
.tint{background:var(--mist);border-block:1px solid var(--line)}
.grid{display:grid;gap:1rem}
.g3{grid-template-columns:repeat(3,1fr)}
.g2{grid-template-columns:repeat(2,1fr)}
@media (max-width:900px){.g3{grid-template-columns:repeat(2,1fr)}}
@media (max-width:600px){.g3,.g2{grid-template-columns:1fr}}

.type-tile{position:relative;display:flex;flex-direction:column;gap:.35rem;padding:1.4rem;border-radius:var(--r);background:#fff;border:1.5px solid var(--line);text-decoration:none;color:var(--ink);transition:transform .2s,box-shadow .2s,border-color .2s;overflow:hidden}
.type-tile:hover{transform:translateY(-3px);box-shadow:var(--shadow-lg);border-color:var(--aqua);color:var(--ink)}
.type-tile .ico{width:48px;height:48px;border-radius:14px;background:var(--foam);display:grid;place-items:center;margin-bottom:.6rem;color:var(--brand)}
.type-tile .ico svg{width:26px;height:26px}
.type-tile h3{margin:0}
.type-tile p{margin:0;color:var(--muted);font-size:.95rem;line-height:1.5}
.type-tile .more{margin-top:.6rem;font-weight:650;font-size:.9rem;color:var(--brand)}

.city-tile{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:230px;padding:1.5rem;border-radius:24px;color:#fff;text-decoration:none;overflow:hidden;isolation:isolate;transition:transform .25s,box-shadow .25s;background:var(--ink)}
.city-tile:hover{transform:translateY(-4px);box-shadow:var(--shadow-lg);color:#fff}
.city-tile::before{content:"";position:absolute;inset:0;z-index:-2;background:radial-gradient(120% 120% at 100% 0%,var(--t),transparent 60%),linear-gradient(160deg,#0F3A5E,#0B2239)}
.city-tile svg{position:absolute;right:-20px;top:-10px;z-index:-1;width:170px;opacity:.28}
.city-tile h3{font-size:1.9rem;color:#fff;margin:0 0 .2rem}
.city-tile span{color:#D5E8EE;font-size:.95rem}
.city-tile .pill{position:absolute;left:1.5rem;top:1.5rem;font:650 .75rem/1 var(--text);background:rgba(255,255,255,.16);backdrop-filter:blur(6px);padding:.45rem .7rem;border-radius:999px;color:#fff}

.steps{counter-reset:s;display:grid;grid-template-columns:repeat(3,1fr);gap:1rem}
.step{counter-increment:s;background:#fff;border:1.5px solid var(--line);border-radius:var(--r);padding:1.5rem}
.step::before{content:counter(s);display:grid;place-items:center;width:2.25rem;height:2.25rem;border-radius:50%;background:var(--sun);font:800 1rem var(--display);margin-bottom:.9rem}
.step h3{margin-bottom:.3rem}.step p{margin:0;color:var(--muted);font-size:.97rem}
@media (max-width:760px){.steps{grid-template-columns:1fr}}

.owner-cta{position:relative;border-radius:32px;padding:clamp(2rem,5vw,3.5rem);background:linear-gradient(135deg,#0B2239 0%,#0F4A6E 100%);color:#fff;overflow:hidden;isolation:isolate}
.owner-cta::after{content:"";position:absolute;right:-80px;bottom:-120px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(20,194,214,.55),transparent 65%);z-index:-1}
.owner-cta h2{color:#fff;max-width:20ch}
.owner-cta p{color:#CFE4EA;max-width:36rem;font-size:1.1rem}
.owner-cta .row{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.5rem}
.owner-cta .btn-ghost{background:transparent;color:#fff;border-color:rgba(255,255,255,.4)}
.owner-cta .btn-ghost:hover{border-color:#fff;color:#fff}

/* page head */
.page-head{background:linear-gradient(180deg,var(--foam),#fff);border-bottom:1px solid var(--line);padding:clamp(2rem,5vw,3.5rem) 0 clamp(1.75rem,4vw,2.75rem)}
.page-head h1{font-size:clamp(2.1rem,5vw,3.5rem);margin-bottom:.4em}
.crumbs{font-size:.875rem;color:var(--muted);margin-bottom:1.25rem}
.crumbs ol{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.35rem}
.crumbs li+li::before{content:"/";margin-right:.35rem;color:#9AB0BC}
.crumbs a{color:var(--muted)}.crumbs a:hover{color:var(--ink)}
.facts{display:flex;gap:.75rem;flex-wrap:wrap;margin-top:1.25rem}
.head-grid{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:1rem 3rem;align-items:start}
.head-grid .facts{flex-direction:column;margin:0}
@media (max-width:900px){.head-grid{grid-template-columns:1fr}.head-grid .facts{flex-direction:row}}
.fact{background:#fff;border:1.5px solid var(--line);border-radius:14px;padding:.7rem 1rem;font-size:.9rem;color:var(--muted)}
.fact b{display:block;color:var(--ink);font:700 1rem var(--text)}

.filters{position:sticky;top:68px;z-index:20;background:rgba(255,255,255,.9);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid var(--line);padding:.75rem 0}
.filters .chips{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;padding:2px}
.filters .chips::-webkit-scrollbar{display:none}
.filters .chip{flex:none}
.filters .lbl{font:650 .8rem var(--text);color:var(--muted);margin-right:.25rem;align-self:center;flex:none}
.anchor{position:relative;top:-140px;display:block;height:0;visibility:hidden}
body:not(:has(.anchor:target)) .chip[href="#f-all"],body:has(#f-all:target) .chip[href="#f-all"]{background:var(--ink);color:#fff;border-color:var(--ink)}
${filterRules}
@media (max-width:760px){.filters{top:60px}}

.layout{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:2.5rem;align-items:start;padding:2rem 0 4rem}
@media (max-width:980px){.layout{grid-template-columns:1fr}}
.list{display:grid;gap:1rem}
.wash{position:relative;background:#fff;border:1.5px solid var(--line);border-radius:var(--r);padding:1.4rem;display:grid;gap:.9rem;transition:box-shadow .2s,border-color .2s,transform .2s}
.wash:hover{box-shadow:var(--shadow-lg);border-color:#B9D5DC;transform:translateY(-2px)}
.wash.spons{border-color:#F2D26B;background:linear-gradient(180deg,#FFFBEA,#fff 60%)}
.wash .top{display:flex;justify-content:space-between;gap:1rem;align-items:start}
.wash h3{margin:0;font-size:1.3rem}
.wash h3 a{color:var(--ink);text-decoration:none}
.wash h3 a:hover{color:var(--brand);text-decoration:underline}
.where{color:var(--muted);font-size:.93rem;margin:.15rem 0 0}
.ex{flex:none;font:700 .7rem/1 var(--text);letter-spacing:.05em;text-transform:uppercase;color:var(--ink2);background:var(--foam);border:1px dashed #9DBBC4;border-radius:999px;padding:.4rem .6rem;white-space:nowrap}
.spons-label{font:650 .8rem/1.35 var(--text);color:#6E5200;background:#FFF1B8;border-radius:10px;padding:.5rem .7rem}
.meta{display:flex;flex-wrap:wrap;gap:.4rem .6rem;align-items:center}
.tag{font:600 .8rem/1 var(--text);padding:.45rem .7rem;border-radius:999px;background:var(--foam);color:var(--ink);border:1px solid #C8E3E8}
.tag.mem{background:#E4F7EC;border-color:#B5E3C6;color:#0E5B30}
.tag.nomem{background:#F3F5F7;border-color:#E1E6EB;color:var(--muted)}
.hrs{display:flex;align-items:center;gap:.4rem;font-size:.92rem;color:var(--ink2)}
.hrs svg{width:16px;height:16px;color:var(--muted);flex:none}
.wash p.blurb{margin:0;color:var(--ink2);font-size:.97rem}
.actions{display:flex;gap:.5rem;flex-wrap:wrap}
.side{position:sticky;top:150px;display:grid;gap:1rem}
@media (max-width:980px){.side{position:static}}
.card{background:var(--mist);border:1.5px solid var(--line);border-radius:var(--r);padding:1.4rem}
.card h3{margin-bottom:.4rem}.card p{color:var(--ink2);font-size:.95rem}
.card.dark{background:var(--ink);border-color:var(--ink);color:#D8E8EE}.card.dark h3{color:#fff}.card.dark p{color:#C5DAE2}
.disclose{font-size:.85rem;color:var(--muted);margin-top:1rem}

/* content */
.prose{max-width:720px}
.prose h2{margin-top:2.2em;font-size:clamp(1.5rem,3vw,2rem)}
.prose h3{margin-top:1.6em}
.prose ul,.prose ol{padding-left:1.25rem}.prose li{margin:.35em 0}
.prose table{width:100%;border-collapse:collapse;font-size:.95rem;margin:1.25rem 0;border:1.5px solid var(--line);border-radius:var(--r-sm);overflow:hidden;display:block;overflow-x:auto}
.prose th,.prose td{text-align:left;padding:.75rem .9rem;border-bottom:1px solid var(--line);vertical-align:top}
.prose th{background:var(--foam);font-weight:700;white-space:nowrap}
.callout{background:var(--foam);border-left:4px solid var(--aqua);border-radius:0 var(--r-sm) var(--r-sm) 0;padding:1rem 1.25rem;margin:1.5rem 0}
.callout p:last-child{margin:0}
.faq details{border:1.5px solid var(--line);border-radius:var(--r-sm);padding:0 1.1rem;margin-bottom:.6rem;background:#fff;transition:border-color .2s}
.faq details[open]{border-color:var(--aqua);background:var(--mist)}
.faq summary{cursor:pointer;font:650 1.02rem var(--text);padding:1rem 0;list-style:none;display:flex;justify-content:space-between;gap:1rem}
.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";font:500 1.5rem/1 var(--text);color:var(--brand);transition:transform .2s}
.faq details[open] summary::after{transform:rotate(45deg)}
.faq p{color:var(--ink2);padding-bottom:1rem;margin:0}
.calc{background:#fff;border:1.5px solid var(--line);border-radius:var(--r);padding:1.4rem;margin:1.5rem 0;box-shadow:var(--shadow)}
.calc label{display:block;font-weight:650;font-size:.92rem;margin:.6rem 0 .2rem}
.calc input[type=number]{width:100%;font:500 1.05rem var(--text);padding:.7rem .9rem;border:1.5px solid var(--line);border-radius:12px}
.calc .out{margin-top:1rem;font:700 1.15rem/1.3 var(--display);background:var(--foam);padding:1rem;border-radius:12px}
.calc-row{display:grid;grid-template-columns:1fr 1fr;gap:1rem}

/* plans */
.plans{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;align-items:stretch}
@media (max-width:900px){.plans{grid-template-columns:1fr}}
.plan{display:flex;flex-direction:column;border:1.5px solid var(--line);border-radius:24px;padding:1.75rem;background:#fff}
.plan.hot{border-color:var(--ink);box-shadow:var(--shadow-lg);position:relative}
.plan .badge{position:absolute;top:-.8rem;left:1.5rem;background:var(--sun);font:700 .75rem var(--text);padding:.4rem .7rem;border-radius:999px;letter-spacing:.03em}
.plan h3{margin-bottom:.2rem}
.price{font:800 3rem/1 var(--display);letter-spacing:-.04em;margin:.6rem 0 .2rem}
.price small{font:500 1rem var(--text);color:var(--muted);letter-spacing:0}
.plan ul{list-style:none;padding:0;margin:1.25rem 0;display:grid;gap:.6rem;flex:1}
.plan li{display:flex;gap:.6rem;font-size:.97rem;line-height:1.4}
.plan li::before{content:"";flex:none;width:1.2rem;height:1.2rem;border-radius:50%;margin-top:.1rem;background:var(--foam) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='m5.5 10.5 3 3 6-7' fill='none' stroke='%23086E7D' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat}
.soon{display:inline-block;font:650 .8rem var(--text);background:#FFF1B8;color:#6E5200;border-radius:999px;padding:.4rem .75rem}

/* profile */
.profile{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:2.5rem;padding:2rem 0 4rem;align-items:start}
@media (max-width:980px){.profile{grid-template-columns:1fr}}
.kv{display:grid;grid-template-columns:auto 1fr;gap:.55rem 1.25rem;font-size:.97rem;margin:0}
.kv dt{color:var(--muted)}.kv dd{margin:0;font-weight:550}
.svc{display:flex;flex-wrap:wrap;gap:.5rem;list-style:none;padding:0;margin:0 0 1.5rem}
.svc li{background:var(--foam);border:1px solid #C8E3E8;border-radius:999px;padding:.5rem .85rem;font-size:.92rem;font-weight:550}
.art{border-radius:24px;overflow:hidden;margin-bottom:1.5rem;background:linear-gradient(160deg,#0F3A5E,#0B2239)}
.art svg{width:100%;height:auto}

/* build log */
.log{position:relative;display:grid;gap:1.5rem;padding-left:1.75rem;border-left:2px solid var(--line);margin-left:.4rem}
.entry{position:relative;background:#fff;border:1.5px solid var(--line);border-radius:var(--r);padding:1.4rem}
.entry::before{content:"";position:absolute;left:calc(-1.75rem - 7px);top:1.7rem;width:12px;height:12px;border-radius:50%;background:var(--aqua);border:3px solid #fff;box-shadow:0 0 0 2px var(--aqua)}
.entry time{font:700 .8rem var(--text);color:var(--brand);letter-spacing:.06em;text-transform:uppercase}
.entry h3{margin:.3rem 0 .5rem}.entry p,.entry ul{margin:0 0 .6em;color:var(--ink2);font-size:.98rem}.entry ul{padding-left:1.2rem}
.status{display:inline-block;font:700 .72rem var(--text);padding:.3rem .55rem;border-radius:999px;background:#E4F7EC;color:#0E5B30;margin-left:.4rem;vertical-align:middle}
.status.next{background:#FFF1B8;color:#6E5200}

/* footer */
.ftr{background:var(--ink);color:#C5DAE2;padding:3.5rem 0 2rem;margin-top:0}
.ftr .cols{display:grid;grid-template-columns:1.4fr repeat(3,1fr);gap:2rem}
@media (max-width:760px){.ftr .cols{grid-template-columns:1fr 1fr}.ftr .cols>:first-child{grid-column:1/-1}}
.ftr h4{font:700 .8rem var(--text);letter-spacing:.08em;text-transform:uppercase;color:#fff;margin:0 0 .9rem}
.ftr ul{list-style:none;margin:0;padding:0;display:grid;gap:.5rem}
.ftr a{color:#C5DAE2;text-decoration:none;font-size:.95rem}.ftr a:hover{color:#fff;text-decoration:underline}
.ftr .logo{color:#fff;margin-bottom:.8rem}.ftr .logo em{color:var(--aqua)}
.ftr p{font-size:.92rem;max-width:28rem}
.ftr .fine{border-top:1px solid rgba(255,255,255,.14);margin-top:2.5rem;padding-top:1.25rem;font-size:.85rem;color:#9FBAC5}

.notfound{text-align:center;padding:6rem 0}
${''}
`;
