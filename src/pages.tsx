import { CITIES, TYPE_META, TYPE_ORDER, type City, type WashType } from './data';
import { Faq, PageHead, Shell, faqLd, ld } from './layout';
import { HeroArt, CityArt, TypeGuide } from './components';
import { Icon } from './layout';

type S = { siteUrl: string };

export const Home = ({ siteUrl }: S) => (
  <Shell siteUrl={siteUrl} path="/" title="Car Wash Locator: Find a Car Wash Near You | Carwash.directory"
    description="A simple car wash locator with city guides for Austin, Denver and Tampa, plus plain-English guides to wash types and unlimited memberships."
    schema={[{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Carwash.directory', url: siteUrl + '/', potentialAction: { '@type': 'SearchAction', target: siteUrl + '/search?q={query}', 'query-input': 'required name=query' } }]}>
    <div class="hero">
      <div class="wrap">
        <div>
          <div class="eyebrow">Car wash locator</div>
          <h1>Find a wash that gets your car <em>properly clean.</em></h1>
          <p class="lede">Search by city or ZIP to open a local car wash guide: what the weather does to your paint, which wash type suits it, and answers to common questions. No sign-ups, no booking fees.</p>
          <form class="search" action="/search" method="get" role="search">
            <Icon name="search" />
            <input name="q" type="search" list="cities" placeholder="City or ZIP code" aria-label="City or ZIP code" autocomplete="off" />
            <datalist id="cities">{CITIES.map((c) => <option value={`${c.name}, ${c.state}`} />)}</datalist>
            <button class="btn btn-primary" type="submit">Search</button>
          </form>
          <div class="chips" aria-label="City guides">
            {CITIES.map((c) => <a class="chip" href={`/car-wash/${c.slug}`}><i style={`background:${c.tint}`}></i>{c.name}</a>)}
          </div>
        </div>
        <div class="hero-art"><HeroArt /></div>
      </div>
    </div>

    <section>
      <div class="wrap">
        <div class="sec-head"><div><div class="eyebrow">Wash types</div><h2>Pick the kind of clean you want</h2></div><p>Not sure which is right? Start with our two-minute guides.</p></div>
        <div class="grid g3">
          {([
            ['tunnel', '/guides/touchless-vs-tunnel-car-wash', 'Read the guide'],
            ['touchless', '/car-wash/denver-co/touchless', 'Touchless in Denver’s winters'],
            ['self-serve', '/guides/touchless-vs-tunnel-car-wash#look-for', 'What to look for at any wash'],
            ['hand-wash', '/car-wash/austin-tx', 'Austin car wash guide'],
            ['detailing', '/car-wash/tampa-fl', 'Tampa car wash guide'],
            ['membership', '/guides/are-unlimited-car-wash-memberships-worth-it', 'Are they worth it?'],
          ] as const).map(([t, href, cta]) => (
            <a class="type-tile" href={href}>
              <span class="ico"><Icon name={t} /></span>
              <h3>{TYPE_META[t].label}</h3>
              <p>{TYPE_META[t].blurb}</p>
              <span class="more">{cta} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section class="tint" id="cities">
      <div class="wrap">
        <div class="sec-head"><div><div class="eyebrow">City guides</div><h2>Start with your city</h2></div><p>More cities are on the way. Local listings are coming soon.</p></div>
        <div class="grid g3">
          {CITIES.map((c) => (
            <a class="city-tile" style={`--t:${c.tint}`} href={`/car-wash/${c.slug}`}>
              <CityArt /><span class="pill">City guide</span>
              <h3>{c.name}, {c.state}</h3><span>{c.tagline}</span>
            </a>
          ))}
        </div>
      </div>
    </section>

    <section>
      <div class="wrap">
        <div class="sec-head"><div><div class="eyebrow">How it works</div><h2>How the locator will work</h2></div></div>
        <div class="steps">
          <div class="step"><h3>Search</h3><p>Enter a city or ZIP, or pick a city guide.</p></div>
          <div class="step"><h3>Filter</h3><p>Once listings are live, narrow to touchless, tunnel, self-serve, hand wash or detailing, and see who offers a membership.</p></div>
          <div class="step"><h3>Go</h3><p>Open directions in Maps, or visit the wash’s own site for current prices and hours.</p></div>
        </div>
      </div>
    </section>

    <section style="padding-top:0">
      <div class="wrap">
        <div class="owner-cta">
          <div class="eyebrow" style="color:var(--sun)">For car wash owners</div>
          <h2>Know a great wash? List it free.</h2>
          <p>Free to claim. Keep your hours, services and website link current, and send more drivers to your door. Want to stand out? Optional paid plans are coming soon.</p>
          <div class="row"><a class="btn btn-sun" href="/for-owners">List your wash free</a><a class="btn btn-ghost" href="/for-owners#plans">See plans</a></div>
        </div>
      </div>
    </section>
  </Shell>
);

const OwnerCard = () => (
  <div class="card dark">
    <h3>Own a car wash?</h3>
    <p>Know a great wash? List it free and keep your details up to date.</p>
    <a class="btn btn-sun btn-sm" href="/for-owners">List it free</a>
  </div>
);
const HowCard = () => (
  <div class="card">
    <h3>How listings will work</h3>
    <p>We only publish real, verified listings. Each one will link to the wash’s own site. We don’t take bookings or payments, and we don’t rank by who pays.</p>
    <p class="disclose" style="margin:0">Paid cards will always read “Sponsored · Paid placement. Not a ranking or endorsement.”</p>
  </div>
);
const GuidesCard = () => (
  <div class="card"><h3>Guides</h3><p><a href="/guides/touchless-vs-tunnel-car-wash">Touchless vs. tunnel car wash</a></p><p style="margin:0"><a href="/guides/are-unlimited-car-wash-memberships-worth-it">Are unlimited memberships worth it?</a></p></div>
);

const ComingSoon = ({ city }: { city: City }) => (
  <div class="card" style="border:2px dashed var(--line)">
    <h2 style="margin-top:0">Listings coming soon</h2>
    <p>We’re adding real, verified car washes in {city.name} one city at a time, and we won’t publish made-up listings in the meantime. Until then, this page is a local guide to keeping your car clean in {city.name}.</p>
    <p style="margin-bottom:0"><b>Know a great wash in {city.name}?</b> <a href="/for-owners">List it free</a>.</p>
  </div>
);

export const CityPage = ({ siteUrl, city }: S & { city: City }) => {
  const path = `/car-wash/${city.slug}`;
  const crumbs = [{ name: 'Home', path: '/' }, { name: `Car Washes in ${city.name}`, path }];
  const touch = city.slug === 'denver-co';
  return (
    <Shell siteUrl={siteUrl} path={path} crumbs={crumbs}
      title={`Car Wash Guide for ${city.name}, ${city.state}: Wash Types, Tips & FAQ | Carwash.directory`}
      description={`A local car wash guide for ${city.name}, ${city.state}: what the local weather does to your car, how the wash types compare, and answers to common questions. Listings coming soon.`}
      schema={[faqLd(city.faqs)]}>
      <PageHead crumbs={crumbs}>
        <div class="eyebrow">{city.stateName} · City guide</div>
        <h1>Car Washes in {city.name}: A Local Guide</h1>
        <div class="head-grid">
          <div>{city.intro.map((p) => <p class="lede" style="font-size:1.08rem;max-width:44rem">{p}</p>)}</div>
          <div class="facts">{city.facts.map((f) => <div class="fact"><b>{f.v}</b>{f.k}</div>)}</div>
        </div>
      </PageHead>
      <div class="wrap layout" style="padding-top:2.5rem">
        <div>
          <ComingSoon city={city} />
          {touch && <p style="margin:1.5rem 0 0;color:var(--ink2)">Washing through winter? <a href="/car-wash/denver-co/touchless">Read our guide to touchless washing in Denver</a>.</p>}
          <div style="margin-top:3rem">
            <h2>Types of car wash you’ll find in {city.name}</h2>
            <TypeGuide />
          </div>
          <div style="margin-top:3rem">
            <h2>{city.name} car wash questions</h2>
            <Faq items={city.faqs} />
          </div>
        </div>
        <aside class="side"><OwnerCard /><HowCard /><GuidesCard /></aside>
      </div>
    </Shell>
  );
};

export const TypeCityPage = ({ siteUrl, city, type }: S & { city: City; type: WashType }) => {
  const path = `/car-wash/${city.slug}/${type}`;
  const name = `Touchless Car Washes in ${city.name}`;
  const crumbs = [{ name: 'Home', path: '/' }, { name: `Car Washes in ${city.name}`, path: `/car-wash/${city.slug}` }, { name: name, path }];
  const faqs = [
    { q: 'What is a touchless car wash?', a: 'A touchless wash cleans with high-pressure water and detergents. Nothing but water and soap touches the paint, so there is no brush or cloth contact.' },
    { q: 'Do touchless car washes clean as well as tunnels?', a: 'They are excellent for dust, pollen, road film and salt. Heavily baked-on grime can need the extra scrubbing action of a soft-touch tunnel or a hand wash.' },
    { q: 'Are touchless washes good in a Denver winter?', a: 'Yes, especially ones with an undercarriage rinse to remove salt and mag chloride. Wash on a day above freezing when you can.' },
  ];
  return (
    <Shell siteUrl={siteUrl} path={path} crumbs={crumbs}
      title={`${name}, ${city.state}: A Winter Guide | Carwash.directory`}
      description={`Touchless car washes in ${city.name}, ${city.state}: how touchless washing works, when it handles road salt well, and what to look for. Listings coming soon.`}
      schema={[faqLd(faqs)]}>
      <PageHead crumbs={crumbs}>
        <div class="eyebrow">{TYPE_META[type].label} · {city.stateName}</div>
        <h1>{name}: A Guide</h1>
        <p class="lede">{TYPE_META[type].blurb} In Denver, that makes touchless a popular choice through the salt season, especially at locations with an undercarriage rinse.</p>
        <div class="chips" style="margin-top:1.25rem"><a class="chip" href={`/car-wash/${city.slug}`}>← {city.name} car wash guide</a><a class="chip" href="/guides/touchless-vs-tunnel-car-wash">Touchless vs. tunnel guide</a></div>
      </PageHead>
      <div class="wrap layout">
        <div>
          <ComingSoon city={city} />
          <div style="margin-top:3rem">
            <h2>When touchless is a good fit</h2>
            <ul>
              <li><b>Light to moderate road film and salt:</b> high-pressure water and an undercarriage rinse clear most of it without contact.</li>
              <li><b>Newer paint or a ceramic coating:</b> no brushes or cloth means no brush marks.</li>
              <li><b>Heavy caked mud or baked-on bugs:</b> a pre-soak, a tunnel or a hand wash usually does more.</li>
            </ul>
            <h2>What to look for in a touchless wash</h2>
            <ul>
              <li>An undercarriage spray, which matters most while roads are treated.</li>
              <li>A spot-free or soft-water rinse, so minerals don’t dry on the paint.</li>
              <li>Posted hours, prices and clear damage-claim instructions.</li>
            </ul>
          </div>
          <div style="margin-top:3rem"><h2>Touchless washing in {city.name}: FAQ</h2><Faq items={faqs} /></div>
        </div>
        <aside class="side"><OwnerCard /><HowCard /><GuidesCard /></aside>
      </div>
    </Shell>
  );
};

export const SearchPage = ({ siteUrl, q }: S & { q: string }) => (
  <Shell siteUrl={siteUrl} path="/search" title="Search Car Washes | Carwash.directory" description="Search for car wash city guides by city or ZIP code.">
    <div class="narrow notfound">
      <h1 style="font-size:2.4rem">{q ? <>No city guide for “{q}” yet</> : 'Search for a city or ZIP'}</h1>
      <p class="lede" style="margin-inline:auto">We cover three cities so far. Pick one to read its guide.</p>
      <div class="chips" style="justify-content:center;margin-top:1.5rem">{CITIES.map((c) => <a class="chip" href={`/car-wash/${c.slug}`}>{c.name}, {c.state}</a>)}</div>
    </div>
  </Shell>
);

export const NotFound = ({ siteUrl }: S) => (
  <Shell siteUrl={siteUrl} path="/404" title="Page not found | Carwash.directory" description="That page doesn’t exist.">
    <div class="narrow notfound">
      <h1>Off the map</h1>
      <p class="lede">We couldn’t find that page. Try a city guide instead.</p>
      <div class="chips" style="justify-content:center;margin-top:1.5rem">{CITIES.map((c) => <a class="chip" href={`/car-wash/${c.slug}`}>{c.name}, {c.state}</a>)}</div>
    </div>
  </Shell>
);
void ld;
void TYPE_ORDER;
