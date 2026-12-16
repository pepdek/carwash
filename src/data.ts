// City guide content. No business listings are stored here: the site shows no inventory until real, verified listings are added.
export type WashType = 'tunnel' | 'touchless' | 'self-serve' | 'hand-wash' | 'detailing';

export const TYPE_META: Record<WashType | 'membership', { label: string; short: string; blurb: string }> = {
  tunnel: { label: 'Tunnel', short: 'Tunnel', blurb: 'Ride a conveyor through brushes, foam and dryers. Fast and thorough.' },
  touchless: { label: 'Touchless', short: 'Touchless', blurb: 'High-pressure water and detergents, with nothing touching your paint.' },
  'self-serve': { label: 'Self-serve', short: 'Self-serve', blurb: 'Pull into a bay and wash it yourself. Cheap, and you control the details.' },
  'hand-wash': { label: 'Hand wash', short: 'Hand wash', blurb: 'A crew washes and dries by hand. Gentle and detail-oriented.' },
  detailing: { label: 'Detailing', short: 'Detailing', blurb: 'Deep interior and exterior cleaning, polish, wax and paint protection.' },
  membership: { label: 'Unlimited memberships', short: 'Membership', blurb: 'A flat monthly fee for as many washes as you like.' },
};
export const TYPE_ORDER: (WashType | 'membership')[] = ['tunnel', 'touchless', 'self-serve', 'hand-wash', 'detailing', 'membership'];

export type City = {
  slug: string; name: string; state: string; stateName: string; tagline: string; zips: string[];
  intro: string[]; facts: { k: string; v: string }[]; faqs: { q: string; a: string }[]; tint: string;
};

export const SITE = 'Carwash.directory';

export const CITIES: City[] = [
  {
    slug: 'austin-tx', name: 'Austin', state: 'TX', stateName: 'Texas', tint: '#14C2D6',
    tagline: 'Pollen, dust and summer sun are hard on paint.',
    zips: ['78701', '78702', '78704', '78705', '78722', '78723', '78731', '78745', '78749', '78750', '78756', '78757'],
    intro: [
      'Austin cars take a beating from cedar and oak pollen in spring, fine limestone dust year-round and long stretches of UV-heavy sun. That makes a regular rinse more than a vanity thing: pollen and bug residue left on paint in summer heat can etch the clear coat.',
      'You will find everything from fast express tunnels along the big commuter roads to hand-wash crews and detailers closer to downtown. Expect everything from fast express tunnels along the big commuter roads to hand-wash crews and detailers closer to downtown.',
    ],
    facts: [{ k: 'Typical wash cadence', v: 'Every 2–3 weeks' }, { k: 'Peak pollen', v: 'Feb–Apr, Oct–Dec' }, { k: 'Water rules', v: 'Check city stage' }],
    faqs: [
      { q: 'How often should I wash my car in Austin?', a: 'Every two to three weeks is a sensible baseline. Wash sooner after heavy pollen days, after driving through construction dust, and when bug splatter has baked on in summer.' },
      { q: 'Are touchless washes good for pollen?', a: 'Yes for light to moderate pollen: a touchless wash rinses it away without contact. A thick layer that has been wet and dried on the paint can need a pre-soak or a hand wash.' },
      { q: 'Do car washes in Austin follow water restrictions?', a: 'Commercial car washes usually recycle water and may have different rules from home washing. Rules change with drought stage, so check the City of Austin’s current guidance if you plan to wash at home.' },
      { q: 'How do I find a wash with a membership?', a: 'Many tunnel and touchless washes sell unlimited plans. Check the wash’s own site for current plan prices, cancellation terms and whether the plan covers every location.' },
    ],
  },
  {
    slug: 'denver-co', name: 'Denver', state: 'CO', stateName: 'Colorado', tint: '#7AA7FF',
    tagline: 'Road salt, mag chloride and dry air all year.',
    zips: ['80202', '80203', '80205', '80206', '80207', '80209', '80211', '80218', '80220', '80238', '80246'],
    intro: [
      'Winter in Denver means de-icer on the roads, and magnesium chloride is especially good at clinging to the underside of a car. A wash with an undercarriage rinse is worth the extra dollar or two when roads are treated.',
      'Dry air and strong sun are hard on paint and trim year-round, which is why so many locals favor touchless and hand-wash options for gentler care. Our touchless guide for Denver covers what to look for when roads are treated.',
    ],
    facts: [{ k: 'Road treatment', v: 'Salt and mag chloride' }, { k: 'Look for', v: 'Undercarriage rinse' }, { k: 'Dry-time tip', v: 'Wash above freezing' }],
    faqs: [
      { q: 'Should I wash my car in winter in Denver?', a: 'Yes, ideally every one to two weeks while roads are treated. Pick a day above freezing when you can so doors and locks do not freeze, and add an undercarriage rinse.' },
      { q: 'Is a touchless wash enough to remove road salt?', a: 'A touchless wash with an undercarriage spray removes most loose salt and film. Heavily caked grime can need a pre-soak or a different wash type.' },
      { q: 'What does an undercarriage wash do?', a: 'It sprays the underside of the car to rinse away salt, mag chloride and mud that can promote rust over time.' },
      { q: 'Can I use a car wash when it is freezing?', a: 'Many do stay open, but water can freeze on seals and handles. Dry the door edges, and give the car a few minutes of driving before parking outside.' },
    ],
  },
  {
    slug: 'tampa-fl', name: 'Tampa', state: 'FL', stateName: 'Florida', tint: '#FFB84D',
    tagline: 'Salt air, lovebugs and daily thunderstorms.',
    zips: ['33602', '33605', '33606', '33607', '33609', '33610', '33611', '33612', '33614', '33618', '33629'],
    intro: [
      'Tampa Bay is hard on a finish: salt in the air near the water, lovebug and mayfly season twice a year, and strong sun that bakes everything on. Lovebug residue in particular is acidic, so the sooner it comes off the better.',
      'Unlimited memberships are popular here because many drivers wash weekly. If you are weighing a membership, our guide walks through the break-even math and the fine print to check.',
    ],
    facts: [{ k: 'Lovebug seasons', v: 'May and Sept' }, { k: 'Salt air', v: 'Year-round near coast' }, { k: 'Most popular', v: 'Memberships' }],
    faqs: [
      { q: 'How do I get lovebugs off my car?', a: 'Wash as soon as you can: soak the front end with water, then use a wash with a bug pre-treatment or hand wash. Waiting lets the residue etch the paint.' },
      { q: 'Does salt air really damage cars in Tampa?', a: 'Over time, yes. Salt can speed up corrosion on exposed metal, especially if you live close to the bay or beaches. Regular washing, including the undercarriage, helps.' },
      { q: 'Are unlimited memberships worth it in Tampa?', a: 'If you wash more than about twice a month, a membership often pays for itself. See our guide for the break-even math.' },
      { q: 'Can I wash my car after rain?', a: 'Rain does not clean a car; it can leave mineral spots as it dries. A quick wash after storms is a good habit.' },
    ],
  },
];


export const cityBySlug = (s: string) => CITIES.find((x) => x.slug === s);
