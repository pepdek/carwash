import { TYPE_META, TYPE_ORDER } from './data';
import { Icon } from './layout';

// Wash-type explainer cards shown on city guide pages while listings are not yet published.
export const TypeGuide = () => (
  <div class="grid g3">
    {TYPE_ORDER.map((t) => (
      <div class="type-tile">
        <span class="ico"><Icon name={t} /></span>
        <h3>{TYPE_META[t].label}</h3>
        <p>{TYPE_META[t].blurb}</p>
      </div>
    ))}
  </div>
);

export const HeroArt = () => (
  <svg viewBox="0 0 520 440" role="img" aria-label="Illustration of a yellow car coming out of a car wash tunnel with bubbles and sparkle">
    <defs>
      <linearGradient id="tun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A8FA3" /><stop offset="1" stop-color="#0B3F63" /></linearGradient>
      <linearGradient id="gnd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B2239" /><stop offset="1" stop-color="#14456B" /></linearGradient>
      <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#8FEAF4" stop-opacity=".9" /><stop offset="1" stop-color="#8FEAF4" stop-opacity="0" /></radialGradient>
    </defs>
    <circle cx="260" cy="215" r="205" fill="#D9F3F7" />
    <path d="M70 352V190a110 110 0 0 1 110-110h160a110 110 0 0 1 110 110v162z" fill="url(#tun)" />
    <ellipse cx="260" cy="250" rx="150" ry="110" fill="url(#glow)" />
    <path d="M70 352V190a110 110 0 0 1 110-110h160a110 110 0 0 1 110 110v162" fill="none" stroke="#0B2239" stroke-width="16" stroke-linejoin="round" />
    <path d="M60 352h400" stroke="#0B2239" stroke-width="16" stroke-linecap="round" />
    {/* nozzles + water */}
    <g fill="#fff">
      {[150, 200, 260, 320, 370].map((x, i) => <rect x={x - 4} y={i === 0 || i === 4 ? 112 : 96} width="8" height="10" rx="3" fill="#0B2239" />)}
      {[150, 200, 260, 320, 370].map((x, i) => <ellipse class="drop" cx={x} cy={(i === 0 || i === 4 ? 128 : 112) + 8} rx="3" ry="8" opacity=".85" />)}
      {[175, 230, 290, 345].map((x) => <ellipse class="drop" cx={x} cy="140" rx="2.5" ry="7" opacity=".7" />)}
    </g>
    {/* car */}
    <g transform="translate(260 340) scale(.86) translate(-277 -340)">
      <path d="M118 322v-34q0-20 22-26l54-12q18-38 58-42h66q34 2 50 38l30 14q18 6 18 30v32z" fill="#FFCB2E" />
      <path d="M118 322v-14h318v14z" fill="#E2A800" />
      <path d="M212 258q12-32 42-34h30v34z" fill="#0F3A5E" />
      <path d="M298 224h26q24 4 36 34h-62z" fill="#0F3A5E" />
      <path d="M220 252q10-24 34-26" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round" />
      <rect x="414" y="284" width="20" height="10" rx="5" fill="#fff" />
      <rect x="296" y="274" width="22" height="5" rx="2.5" fill="#E2A800" />
      <circle cx="186" cy="326" r="30" fill="#0B2239" /><circle cx="186" cy="326" r="13" fill="#fff" /><circle cx="186" cy="326" r="5" fill="#0B2239" />
      <circle cx="368" cy="326" r="30" fill="#0B2239" /><circle cx="368" cy="326" r="13" fill="#fff" /><circle cx="368" cy="326" r="5" fill="#0B2239" />
    </g>
    {/* foam */}
    <g fill="#fff">
      <circle class="bub" cx="248" cy="196" r="14" opacity=".95" /><circle class="bub" cx="272" cy="190" r="10" opacity=".95" /><circle class="bub" cx="298" cy="204" r="12" opacity=".9" />
      <circle class="bub" cx="226" cy="206" r="8" opacity=".9" /><circle class="bub" cx="262" cy="178" r="7" opacity=".85" />
      <circle class="bub" cx="108" cy="240" r="16" opacity=".55" /><circle class="bub" cx="92" cy="282" r="9" opacity=".55" /><circle class="bub" cx="452" cy="250" r="12" opacity=".55" /><circle class="bub" cx="470" cy="300" r="7" opacity=".55" />
    </g>
    <path d="M436 118l8 20 20 8-20 8-8 20-8-20-20-8 20-8z" fill="#FFCB2E" />
    <path d="M98 150l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" fill="#fff" />
  </svg>
);

export const MiniArt = ({ t = '#14C2D6' }: { t?: string }) => (
  <svg viewBox="0 0 520 190" aria-hidden="true">
    <defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color={t} stop-opacity=".9" /><stop offset="1" stop-color="#0B2239" /></linearGradient></defs>
    <rect width="520" height="190" fill="url(#mg)" />
    <g fill="#fff" opacity=".18"><circle cx="60" cy="40" r="26" /><circle cx="120" cy="120" r="14" /><circle cx="440" cy="50" r="34" /><circle cx="480" cy="140" r="16" /><circle cx="330" cy="150" r="10" /></g>
    <g transform="translate(150 70)">
      <path d="M0 80v-18q0-12 14-16l32-7q10-22 34-25h40q20 1 30 22l18 9q11 4 11 18v17z" fill="#FFCB2E" />
      <path d="M52 50q7-19 25-20h18v20z" fill="#0F3A5E" /><path d="M105 30h15q14 3 21 20h-36z" fill="#0F3A5E" />
      <circle cx="44" cy="82" r="17" fill="#0B2239" /><circle cx="44" cy="82" r="7" fill="#fff" />
      <circle cx="152" cy="82" r="17" fill="#0B2239" /><circle cx="152" cy="82" r="7" fill="#fff" />
    </g>
    <path d="M0 160h520" stroke="#fff" stroke-opacity=".25" stroke-width="2" stroke-dasharray="14 14" />
  </svg>
);

export const CityArt = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 6S84 40 84 64a34 34 0 0 1-68 0C16 40 50 6 50 6z" fill="#fff" /></svg>
);
