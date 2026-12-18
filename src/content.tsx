import { Faq, PageHead, Shell, faqLd } from './layout';

type S = { siteUrl: string };
const home = { name: 'Home', path: '/' };

export const GuidesIndex = ({ siteUrl }: S) => {
  const crumbs = [home, { name: 'Guides', path: '/guides' }];
  return (
    <Shell siteUrl={siteUrl} path="/guides" crumbs={crumbs} current="/guides" title="Car Wash Guides: Plain-English Answers | Carwash.directory" description="Short, practical guides to choosing a car wash type and deciding whether an unlimited membership is worth it.">
      <PageHead crumbs={crumbs}><h1>Car wash guides</h1><p class="lede">Short, practical answers to the questions people actually ask before they pull in.</p></PageHead>
      <div class="wrap" style="padding:2.5rem 0 4rem"><div class="grid g2">
        <a class="type-tile" href="/guides/touchless-vs-tunnel-car-wash"><h3>Touchless vs. tunnel car wash</h3><p>How each one cleans, what it costs you in paint risk and cleaning power, and which to choose.</p><span class="more">Read the guide →</span></a>
        <a class="type-tile" href="/guides/are-unlimited-car-wash-memberships-worth-it"><h3>Are unlimited car wash memberships worth it?</h3><p>The break-even math, the fine print, and who should skip a membership.</p><span class="more">Read the guide →</span></a>
      </div></div>
    </Shell>
  );
};

export const GuideTouchless = ({ siteUrl }: S) => {
  const path = '/guides/touchless-vs-tunnel-car-wash';
  const crumbs = [home, { name: 'Guides', path: '/guides' }, { name: 'Touchless vs. tunnel', path }];
  const faqs = [
    { q: 'Do touchless car washes damage paint?', a: 'Touchless washes avoid brush contact, so they cannot cause brush scratches. Their detergents are stronger, though, so they can wear away wax or sealant faster than a gentler wash.' },
    { q: 'Do tunnel car washes scratch your car?', a: 'Well-maintained modern tunnels with foam or soft cloth are generally gentle. Worn or dirty brushes are the risk, so choose a wash that looks clean and well kept.' },
    { q: 'Which is better for a new or ceramic-coated car?', a: 'Many owners of new or coated cars prefer touchless or hand wash to minimize contact. Check your coating maker’s care instructions.' },
    { q: 'Which is better for very dirty cars?', a: 'A tunnel or hand wash usually does better on caked-on mud and bugs because of the physical scrubbing. A touchless wash with a pre-soak can handle moderate dirt.' },
  ];
  return (
    <Shell siteUrl={siteUrl} path={path} crumbs={crumbs} title="Touchless vs. Tunnel Car Wash: Which Is Right for Your Car? | Carwash.directory"
      description="Touchless vs. tunnel car wash: how each works, cleaning power, paint risk and cost, plus a simple way to choose."
      schema={[faqLd(faqs), { '@context': 'https://schema.org', '@type': 'Article', headline: 'Touchless vs. tunnel car wash', author: { '@type': 'Organization', name: 'Carwash.directory' }, dateModified: '2026-12-10' }]}>
      <PageHead crumbs={crumbs}><div class="eyebrow">Guide · 4 min read</div><h1>Touchless vs. tunnel car wash</h1><p class="lede">The short version: touchless is gentler on paint, a tunnel is stronger on dirt. Here’s how to choose.</p></PageHead>
      <div class="wrap" style="padding:2rem 0 4rem"><div class="prose">
        <div class="callout"><p><b>Quick answer.</b> Pick <b>touchless</b> for a lightly dirty car, a new finish, or a ceramic coating. Pick a <b>tunnel</b> (or hand wash) when the car is properly dirty and you want a more thorough clean.</p></div>
        <h2>The two, side by side</h2>
        <table>
          <thead><tr><th></th><th>Touchless</th><th>Tunnel</th></tr></thead>
          <tbody>
            <tr><th>How it cleans</th><td>High-pressure water jets and detergents</td><td>Conveyor pulls the car through foam, cloth or soft brushes, rinses and dryers</td></tr>
            <tr><th>Touches the paint?</th><td>No, only water and soap</td><td>Yes, soft cloth or foam</td></tr>
            <tr><th>Cleaning power</th><td>Good for dust, pollen and light film</td><td>Better on caked-on dirt and bugs</td></tr>
            <tr><th>Paint risk</th><td>No brush marks. Stronger soaps can wear wax</td><td>Low at a well-kept wash. Dirty or worn brushes are the risk</td></tr>
            <tr><th>Speed</th><td>A few minutes, one car at a time</td><td>Often under five minutes, higher volume</td></tr>
            <tr><th>Typical price*</th><td>Often a little more than a basic tunnel wash</td><td>Wide range, with cheap express options</td></tr>
          </tbody>
        </table>
        <p style="font-size:.9rem;color:var(--muted)">*Prices vary by city and package. Check the wash’s own site for current prices.</p>
        <h2>How a touchless wash works</h2>
        <p>You drive into a bay and park. Arms or gantries move around the car spraying pre-soak, detergent and high-pressure rinse water, usually finishing with a spot-free rinse and an air dryer. Because nothing touches the car, there is no friction to lift stubborn dirt, so chemistry and pressure do the work.</p>
        <h2>How a tunnel wash works</h2>
        <p>You put the car in neutral on a conveyor that pulls it through stations: pre-soak, foam or cloth applicators, rinse, wax or sealant options and blowers. The gentle friction of foam or cloth is what lets a tunnel lift dirt a spray alone can leave behind.</p>
        <h2>Which should you choose?</h2>
        <ul>
          <li><b>New car or fresh ceramic coating:</b> touchless or hand wash.</li>
          <li><b>Pollen, dust and light road film:</b> touchless is plenty.</li>
          <li><b>Mud, bugs, tree sap and winter grime:</b> tunnel or hand wash.</li>
          <li><b>Salt-season driving:</b> either, as long as the package includes an undercarriage rinse.</li>
          <li><b>Existing scratches, peeling clear coat or loose trim:</b> be cautious with any automatic wash. A hand wash is safest.</li>
        </ul>
        <h2 id="look-for">What to look for at any wash</h2>
        <ul>
          <li>A clean, well-lit site and clean-looking equipment.</li>
          <li>Spot-free rinse and a good dryer, so you don’t drive off with water spots.</li>
          <li>Posted hours and prices, and clear damage-claim instructions.</li>
        </ul>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <p style="margin-top:2rem">Ready to compare? <a href="/car-wash/denver-co/touchless">Read our guide to touchless washing in Denver</a> or <a href="/car-wash/austin-tx">read the Austin car wash guide</a>.</p>
      </div></div>
    </Shell>
  );
};

export const GuideMembership = ({ siteUrl }: S) => {
  const path = '/guides/are-unlimited-car-wash-memberships-worth-it';
  const crumbs = [home, { name: 'Guides', path: '/guides' }, { name: 'Are memberships worth it?', path }];
  const faqs = [
    { q: 'How many washes make an unlimited plan worth it?', a: 'Divide the monthly price by the price of a single wash. If a plan costs $25 a month and your usual wash is $12, you break even at about two washes a month.' },
    { q: 'Can I cancel an unlimited car wash membership?', a: 'Most plans are month-to-month, but terms differ. Check how to cancel (online, in person or by phone) and whether there is a notice period before you sign up.' },
    { q: 'Do memberships work at more than one location?', a: 'Some work only at one site, others at every site in a chain. If you travel across town, check this first.' },
    { q: 'Who should skip a membership?', a: 'People who wash their car once a month or less, who prefer hand washing, or who are away for months at a time.' },
  ];
  const script = `(function(){var m=document.getElementById('m'),s=document.getElementById('s'),o=document.getElementById('o');function u(){var a=parseFloat(m.value),b=parseFloat(s.value);if(!(a>0&&b>0)){o.textContent='Enter both prices to see your break-even.';return}var n=a/b;var t=Math.ceil(n);o.textContent='You break even at '+n.toFixed(1)+' washes a month. Wash '+t+' or more times a month and the membership saves you money.'}m.addEventListener('input',u);s.addEventListener('input',u);u()})();`;
  return (
    <Shell siteUrl={siteUrl} path={path} crumbs={crumbs} title="Are Unlimited Car Wash Memberships Worth It? The Break-Even Math | Carwash.directory"
      description="Are unlimited car wash memberships worth it? Use a simple break-even calculator, learn the fine print to check and see who should skip a plan."
      schema={[faqLd(faqs), { '@context': 'https://schema.org', '@type': 'Article', headline: 'Are unlimited car wash memberships worth it?', author: { '@type': 'Organization', name: 'Carwash.directory' }, dateModified: '2026-12-10' }]}>
      <PageHead crumbs={crumbs}><div class="eyebrow">Guide · 4 min read</div><h1>Are unlimited car wash memberships worth it?</h1><p class="lede">Usually yes, if you wash twice a month or more. Here’s the math and the fine print.</p></PageHead>
      <div class="wrap" style="padding:2rem 0 4rem"><div class="prose">
        <div class="callout"><p><b>The rule of thumb.</b> Divide the monthly price by what you pay for a single wash. That’s the number of washes you need each month to break even.</p></div>
        <h2>Try the break-even calculator</h2>
        <div class="calc">
          <div class="calc-row">
            <div><label for="m">Membership price per month ($)</label><input id="m" type="number" inputmode="decimal" min="0" step="0.01" value="25" /></div>
            <div><label for="s">Price of one wash you’d buy ($)</label><input id="s" type="number" inputmode="decimal" min="0" step="0.01" value="12" /></div>
          </div>
          <div class="out" id="o" aria-live="polite">You break even at 2.1 washes a month.</div>
        </div>
        <script dangerouslySetInnerHTML={{ __html: script }} />
        <h2>Example math</h2>
        <table>
          <thead><tr><th>Plan</th><th>Single wash</th><th>Break-even</th></tr></thead>
          <tbody>
            <tr><td>$20 / month</td><td>$10</td><td>2 washes</td></tr>
            <tr><td>$25 / month</td><td>$12</td><td>2.1 washes (so 3 to come out ahead)</td></tr>
            <tr><td>$35 / month</td><td>$15</td><td>2.3 washes (so 3)</td></tr>
            <tr><td>$45 / month</td><td>$20</td><td>2.25 washes (so 3)</td></tr>
          </tbody>
        </table>
        <p style="font-size:.9rem;color:var(--muted)">Examples only. Real prices vary by city and wash.</p>
        <h2>When a membership is a good deal</h2>
        <ul>
          <li>You wash weekly or every other week, for example in pollen, salt or lovebug season.</li>
          <li>You park outside and your car gets dirty fast.</li>
          <li>There is a wash on your daily route, so you will actually use it.</li>
          <li>The plan includes extras you’d buy anyway, such as an undercarriage rinse or free vacuums.</li>
        </ul>
        <h2>The fine print to check</h2>
        <ul>
          <li><b>Cancellation:</b> online, in person or by phone? Is there a notice period?</li>
          <li><b>Locations:</b> one site or every location in the chain?</li>
          <li><b>Vehicle limits:</b> is the plan tied to one car, a license plate or a tag?</li>
          <li><b>Wash level:</b> does the base plan include the package you actually want?</li>
          <li><b>Pause options:</b> can you freeze it for travel or a long trip?</li>
          <li><b>Price changes:</b> does the price lock, or can it rise?</li>
        </ul>
        <h2>When to skip it</h2>
        <p>If you wash once a month or less, pay per wash. The same goes if you hand wash at home most of the time, or if the nearest participating wash is a detour.</p>
        <h2>FAQ</h2>
        <Faq items={faqs} />
        <p style="margin-top:2rem">See how local conditions shape wash habits in our city guides for <a href="/car-wash/tampa-fl">Tampa</a>, <a href="/car-wash/austin-tx">Austin</a> and <a href="/car-wash/denver-co">Denver</a>.</p>
      </div></div>
    </Shell>
  );
};

const entries: { date: string; title: string; status?: 'shipped' | 'next'; body: any }[] = [
  { date: 'Dec 10, 2026', title: 'Preview v0.1: the whole site, built on example data', status: 'shipped', body: (<><p>The first full preview is up: a home page, three city pages, a touchless-in-Denver page, two wash profiles, two guides and the owner page.</p><p>Every listing is a clearly labeled fictional example. The preview is hidden from search engines on purpose.</p></>) },
  { date: 'Dec 10, 2026', title: 'Why we are a locator, not a marketplace', status: 'shipped', body: (<><p>Each listing links out to the wash’s own website and to Maps. We don’t take bookings, handle payments or run reviews yet.</p><p>That keeps the site fast and simple, keeps the wash in control of its own prices, and means we have less to get wrong while we are small.</p></>) },
  { date: 'Dec 10, 2026', title: 'Our rules for paid placement', status: 'shipped', body: (<><ul><li>Paid cards always read “Sponsored · Paid placement. Not a ranking or endorsement.”</li><li>Free listing links carry <code>nofollow ugc</code>; paid links carry <code>sponsored nofollow</code>.</li><li>Planned pricing: free to claim, Featured $99/month, Expanded $249/month. Paid plans are not on sale yet.</li></ul></>) },
  { date: 'Dec 10, 2026', title: 'We stay hidden from Google until the pages are real', status: 'shipped', body: (<><p>Thin pages are a risk we don’t need. A city page will only be opened to search engines when it has real, verified listings, its own intro and answers to common questions. Until then, every page sends a noindex signal.</p></>) },
  { date: 'Dec 16, 2026', title: 'Live on carwash.directory, without the example listings', status: 'shipped', body: (<><p>The site is now live on its own domain. We removed every fictional example listing, profile and phone number first, so nothing on the site pretends to be a real business.</p><p>The city pages for Austin, Denver and Tampa are now local guides: local conditions, wash types and common questions, with an honest “Listings coming soon” note. The site stays hidden from search engines until pages carry real, verified listings.</p></>) },
  { date: 'Next', title: 'What’s next', status: 'next', body: (<><ul><li>Add real, verified listings for the first city, sourced from public business information.</li><li>Build the claim flow with a verification step.</li><li>Turn on paid plans once checkout is ready.</li><li>Open pages to search engines in small, careful batches.</li></ul><p>We’ll post each step here as it happens. No dates until we’re sure.</p></>) },
];

export const BuildLog = ({ siteUrl }: S) => {
  const crumbs = [home, { name: 'Build log', path: '/build-log' }];
  return (
    <Shell siteUrl={siteUrl} path="/build-log" crumbs={crumbs} current="/build-log" title="Build Log: How Carwash.directory Is Being Built | Carwash.directory"
      description="We are building Carwash.directory in public. Follow decisions, progress and what’s next.">
      <PageHead crumbs={crumbs}><div class="eyebrow">Building in public</div><h1>Build log</h1><p class="lede">What we shipped, what we decided and why. Newest first.</p></PageHead>
      <div class="narrow" style="padding:2.5rem 0 4rem"><div class="log">
        {entries.map((e) => (
          <article class="entry"><time>{e.date}</time>{e.status && <span class={'status' + (e.status === 'next' ? ' next' : '')}>{e.status === 'next' ? 'Up next' : 'Shipped'}</span>}<h3>{e.title}</h3>{e.body}</article>
        ))}
      </div></div>
    </Shell>
  );
};

export const About = ({ siteUrl }: S) => {
  const crumbs = [home, { name: 'About', path: '/about' }];
  return (
    <Shell siteUrl={siteUrl} path="/about" crumbs={crumbs} title="About Carwash.directory | A Simple Car Wash Locator" description="Carwash.directory is a simple car wash locator that links you to each wash’s own website and to directions.">
      <PageHead crumbs={crumbs}><h1>About Carwash.directory</h1><p class="lede">A fast, honest way to find a car wash near you.</p></PageHead>
      <div class="wrap" style="padding:2rem 0 4rem"><div class="prose">
        <h2>What we do</h2>
        <p>We list car washes by city and type, show hours and whether they offer memberships, and send you straight to the wash’s own website or to directions. That’s it.</p>
        <h2>What we don’t do</h2>
        <p>We don’t take bookings or payments, and we don’t sell your details. We don’t rank listings by who pays. Paid placements will always be labeled.</p>
        <h2>Where listings come from</h2>
        <p>We don’t show any listings yet. When they go live, listings will come from public business information and from owners who claim and update their own profile, and we’ll mark when a listing was last updated.</p>
        <h2>How we make money</h2>
        <p>Claiming a listing is free. We plan to offer optional paid plans for owners who want a Featured placement or an Expanded profile. Paid plans are coming soon.</p>
        <h2>Build in public</h2>
        <p>We’re sharing our progress as we go. Follow along in the <a href="/build-log">build log</a>.</p>
      </div></div>
    </Shell>
  );
};

export const ForOwners = ({ siteUrl }: S) => {
  const crumbs = [home, { name: 'For owners', path: '/for-owners' }];
  const plans = [
    { n: 'Free', p: '$0', d: 'Claim and keep your basics current.', f: ['Listing with name, address, phone and hours', 'Wash types and membership flag', 'Link to your website', 'Edit your details any time'], cta: 'Claim your free listing', hot: false, soon: false },
    { n: 'Featured', p: '$99', d: 'Stand out at the top of your city page.', f: ['Everything in Free', 'Highlighted card at the top of your city page', 'Shown first on matching type pages', 'Monthly clicks report'], cta: 'Featured', hot: true, soon: true },
    { n: 'Expanded', p: '$249', d: 'A full profile that does the selling.', f: ['Everything in Featured', 'Service and price menu', 'Photos and current offers', 'Membership details and a longer description'], cta: 'Expanded', hot: false, soon: true },
  ];
  return (
    <Shell siteUrl={siteUrl} path="/for-owners" crumbs={crumbs} title="For Car Wash Owners: Claim Your Listing | Carwash.directory"
      description="Claim your car wash listing for free. Optional Featured ($99/month) and Expanded ($249/month) plans are coming soon.">
      <PageHead crumbs={crumbs}><div class="eyebrow">For owners</div><h1>Claim your car wash listing</h1><p class="lede">Claiming is free and takes a few minutes. Keep your hours and services right and send more drivers your way.</p></PageHead>
      <section style="padding-bottom:1rem"><div class="wrap">
        <h2>How claiming works</h2>
        <div class="steps">
          <div class="step"><h3>Find your wash</h3><p>Search your city and open your listing.</p></div>
          <div class="step"><h3>Verify</h3><p>We confirm you manage the business by phone or email on file.</p></div>
          <div class="step"><h3>Update</h3><p>Add hours, services, memberships and your website link.</p></div>
        </div>
        <p style="margin-top:1.25rem"><span class="soon">Free claims open with the public launch</span></p>
      </div></section>
      <section id="plans" class="tint"><div class="wrap">
        <div class="sec-head"><div><div class="eyebrow">Plans</div><h2>Simple, honest pricing</h2></div><p><span class="soon">Paid plans coming soon</span></p></div>
        <div class="plans">
          {plans.map((p) => (
            <div class={'plan' + (p.hot ? ' hot' : '')}>
              {p.hot && <span class="badge">Most popular</span>}
              <h3>{p.n}</h3><p style="color:var(--muted);margin:0">{p.d}</p>
              <div class="price">{p.p}<small>{p.soon ? ' / month' : ''}</small></div>
              <ul>{p.f.map((x) => <li>{x}</li>)}</ul>
              {p.soon ? <span class="btn btn-ghost" aria-disabled="true">Coming soon</span> : <span class="btn btn-primary" aria-disabled="true">Opens at launch</span>}
            </div>
          ))}
        </div>
        <p class="disclose">Paid placements are always labeled “Sponsored · Paid placement. Not a ranking or endorsement.” Paid plans don’t buy a ranking position or an endorsement. Plans and prices may change before launch.</p>
      </div></section>
    </Shell>
  );
};

const Stub = ({ siteUrl, path, title, h, children }: S & { path: string; title: string; h: string; children: any }) => {
  const crumbs = [home, { name: h, path }];
  return (
    <Shell siteUrl={siteUrl} path={path} crumbs={crumbs} title={`${title} | Carwash.directory`} description={`${h} for Carwash.directory (draft).`}>
      <PageHead crumbs={crumbs}><h1>{h}</h1><p class="lede">Draft. The full version will be published before public launch.</p></PageHead>
      <div class="wrap" style="padding:2rem 0 4rem"><div class="prose">{children}</div></div>
    </Shell>
  );
};

export const Privacy = ({ siteUrl }: S) => (
  <Stub siteUrl={siteUrl} path="/privacy" title="Privacy Policy" h="Privacy">
    <h2>Right now</h2>
    <p>This site has no forms that collect personal information and no advertising trackers. Our hosting provider may keep standard server logs, such as IP address and page requests, for security and operations.</p>
    <h2>Analytics</h2>
    <p>We use Google Analytics to count page views and, once listings are live, clicks on a business’s phone or website link. Google Analytics sets cookies and receives your IP address, browser and device details, and the pages you visit. For a contact click we record which business and which kind of link, not the number you call or anything you say. Google processes this data under its own <a href="https://policies.google.com/privacy" rel="noopener">privacy policy</a>. You can block it with the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google Analytics opt-out add-on</a> or your browser’s tracker blocking.</p>
    <h2>When claims open</h2>
    <p>We will explain what we collect (for example, owner contact details used for claim verification), why, how long we keep it and how to ask us to delete it. We will not sell your personal information.</p>
    <h2>External links</h2>
    <p>Listings link to businesses’ own sites and to map services, which have their own privacy practices.</p>
    <p style="color:var(--muted)">Draft stub for review. Not final legal text.</p>
  </Stub>
);
export const Terms = ({ siteUrl }: S) => (
  <Stub siteUrl={siteUrl} path="/terms" title="Terms of Use" h="Terms">
    <h2>Information only</h2>
    <p>Carwash.directory provides information to help you find a car wash. Listings, hours, services and prices can change. Check with the wash before you go.</p>
    <h2>Listings</h2>
    <p>We don’t publish any business listings yet. When listings go live, they will describe real businesses, and details can change, so check with the wash before you go.</p>
    <h2>Third-party links and paid placement</h2>
    <p>We link to businesses’ own sites and to maps. We don’t control them. Paid placements are labeled and are not rankings or endorsements.</p>
    <h2>Owners</h2>
    <p>Owners who claim a listing must be authorized to manage the business and keep information accurate.</p>
    <p style="color:var(--muted)">Draft stub for review. Not final legal text.</p>
  </Stub>
);
