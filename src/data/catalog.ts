import type { CatalogItem, CategoryMeta, CategorySlug } from '../types/catalog';

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'weddings',
    name: 'Weddings',
    navLabel: 'Weddings',
    pageTitle: 'Wedding collection',
    subtitle: 'Choose the details that suit your day.',
    description:
      'Curated packages and individual rentals, bespoke wedding print suites, and interactive guest experiences across Cebu.',
    heroImage: {
      id: 'cat-weddings',
      src: '/images/wed-mirror.svg',
      alt: 'Placeholder wedding welcome mirror and floral setup',
      isPlaceholder: true,
    },
  },
  {
    slug: 'birthdays',
    name: 'Birthdays / Debuts',
    navLabel: 'Birthdays / Debuts',
    pageTitle: 'Birthdays & debuts',
    subtitle: 'Thoughtful print, keepsakes, and booth setups for milestone gatherings.',
    description:
      'From 1st birthdays to 18th debuts and milestone dinners—photobooths, acrylic keychains, themed signages, and favor bars.',
    heroImage: {
      id: 'cat-birthdays',
      src: '/images/bday-cake.svg',
      alt: 'Placeholder milestone birthday celebration cake and floral table',
      isPlaceholder: true,
    },
  },
  {
    slug: 'corporate',
    name: 'Corporate',
    navLabel: 'Corporate',
    pageTitle: 'Corporate events',
    subtitle: 'Clean, brand-aligned experiences and event print for teams and guests.',
    description:
      'Branded photobooth overlays, onsite portrait studios, acrylic directional signages, and live souvenir printing for launches and galas.',
    heroImage: {
      id: 'cat-corporate',
      src: '/images/corp-conference.svg',
      alt: 'Placeholder corporate event hall and presentation setup',
      isPlaceholder: true,
    },
  },
  {
    slug: 'rentals',
    name: 'Rentals / Signages',
    navLabel: 'Rentals / Signages',
    pageTitle: 'Rentals & signages',
    subtitle: 'Mirrors, easels, LED monograms, and reception displays ready to style.',
    description:
      'Standalone event rentals with custom vinyl lettering, tabletop frames, banners, and illuminated monograms.',
    heroImage: {
      id: 'cat-rentals',
      src: '/images/rental-monogram.svg',
      alt: 'Placeholder illuminated monogram and event signage rental',
      isPlaceholder: true,
    },
  },
  {
    slug: 'other-celebrations',
    name: 'Other Celebrations',
    navLabel: 'Other Celebrations',
    pageTitle: 'Other celebrations',
    subtitle: 'Christenings, bridal showers, anniversaries, and intimate dinners.',
    description:
      'Flexible print suites, keepsake stations, and photo setups tailored for family milestones and private gatherings.',
    heroImage: {
      id: 'cat-other',
      src: '/images/other-celebration.svg',
      alt: 'Placeholder intimate celebration dining table with candles and florals',
      isPlaceholder: true,
    },
  },
  {
    slug: 'custom-requests',
    name: 'Custom Requests',
    navLabel: 'Custom Requests',
    pageTitle: 'Custom requests',
    subtitle: 'Have a specific motif, paper stock, or experience in mind? Build a custom brief.',
    description:
      'Combine bespoke print specs, non-standard quantities, or custom-built event stations into your inquiry summary.',
    heroImage: {
      id: 'cat-custom',
      src: '/images/custom-sketch.svg',
      alt: 'Placeholder custom event moodboard and paper stock swatches',
      isPlaceholder: true,
    },
  },
];

export const CATEGORIES_MAP = new Map<CategorySlug, CategoryMeta>(
  CATEGORIES.map((category) => [category.slug, category])
);

const img = (
  id: string,
  src: string,
  alt: string,
  caption = 'Placeholder photo'
) => ({
  id,
  src,
  alt,
  caption,
  isPlaceholder: true,
});

export const CATALOG_ITEMS: CatalogItem[] = [
  // ============================
  // WEDDINGS — PACKAGES
  // ============================
  {
    id: 'wed-pkg-ceremony-essentials',
    slug: 'ceremony-essentials-package',
    title: 'Ceremony & Welcome Package',
    category: 'weddings',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription:
      'Welcome selfie mirror, seating chart easel, vow booklets, and ceremony ribbon wands styled together.',
    fullDescription:
      'A cohesive wedding arrival and ceremony bundle combining our gold arch selfie mirror, custom seating chart, pair of personalized vow booklets, and 40 ceremony wands.',
    placeholderPriceLabel: 'From PHP 9,800 (Placeholder)',
    placeholderRatePhp: 9800,
    unitLabel: 'per bundle',
    inclusions: [
      'Full-length gold arch selfie mirror with custom welcome decal',
      'Printed seating chart board on easel (up to 12 tables)',
      'His & Hers linen-textured vow booklets with satin ribbon',
      '40 ceremony exit wands matched to your color palette',
      'Delivery & pickup within Metro Cebu (placeholder terms)',
    ],
    compatibleAddonIds: ['wed-printed-invitations', 'wed-money-envelopes', 'wed-photobooth'],
    images: [
      img('w-pkg1-a', '/images/wed-mirror.svg', 'Selfie mirror welcome setup placeholder'),
      img('w-pkg1-b', '/images/wed-seating.svg', 'Seating chart easel placeholder'),
      img('w-pkg1-c', '/images/wed-vows.svg', 'His and hers vow booklets placeholder'),
    ],
    featuredOnHome: true,
  },
  {
    id: 'wed-pkg-reception-experience',
    slug: 'reception-experience-bundle',
    title: 'Reception Experience Bundle',
    category: 'weddings',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription:
      'Modern photobooth, interactive guestbook station, and onsite printing souvenirs for lively receptions.',
    fullDescription:
      'Designed for seamless guest entertainment from cocktail hour through dinner. Includes custom print layouts, instant souvenirs, and an interactive keepsake guestbook.',
    placeholderPriceLabel: 'From PHP 16,500 (Placeholder)',
    placeholderRatePhp: 16500,
    unitLabel: 'per bundle',
    inclusions: [
      '3-hour modern photobooth with studio lighting & backdrop',
      'Interactive guestbook station with instant double prints & pens',
      'Onsite printing souvenir upgrade (up to 100 magnets/keychains)',
      'Custom monogrammed print template & digital gallery link',
      '2 dedicated onsite attendants',
    ],
    compatibleAddonIds: ['wed-charm-bar', 'wed-pica-pica', 'wed-crew-meals'],
    images: [
      img('w-pkg2-a', '/images/hero-studio.svg', 'Photobooth reception setup placeholder'),
      img('w-pkg2-b', '/images/hero-keychain.svg', 'Acrylic photostrip keychain souvenir placeholder'),
      img('w-pkg2-c', '/images/wed-experiences.svg', 'Interactive keepsake station placeholder'),
    ],
    featuredOnHome: true,
  },
  {
    id: 'wed-pkg-print-suite',
    slug: 'complete-print-paper-suite',
    title: 'Complete Print & Paper Suite',
    category: 'weddings',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription:
      'Printed invitations, matching e-invitation layout, money envelopes, and wedding table essentials.',
    fullDescription:
      'A unified stationery suite from save-the-date sharing to reception table menus, ensuring consistent typography and paper textures across every touchpoint.',
    placeholderPriceLabel: 'From PHP 8,900 (Placeholder)',
    placeholderRatePhp: 8900,
    unitLabel: 'per 50 sets',
    inclusions: [
      '50 printed main invitation suites with envelopes & wax seals',
      'Matching mobile-ready e-invitation layout (PDF & image cards)',
      '50 custom money envelopes for cash gifts / prosperity dance',
      'Reception menu cards & place cards for up to 50 guests',
    ],
    compatibleAddonIds: ['wed-vow-booklets', 'wed-seating-chart', 'wed-entourage-giveaways'],
    images: [
      img('w-pkg3-a', '/images/wed-stationery.svg', 'Printed wedding invitation suite placeholder'),
      img('w-pkg3-b', '/images/wed-vows.svg', 'Vow booklets stationery placeholder'),
    ],
  },

  // ============================
  // WEDDINGS — INDIVIDUAL SERVICES (ALL 20 REQUESTED)
  // ============================
  {
    id: 'wed-selfie-mirror',
    slug: 'selfie-mirror',
    title: 'Selfie mirror',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Full-length gold arch welcome mirror with custom vinyl lettering.',
    fullDescription:
      'An elegant arched mirror welcoming guests at your ceremony or cocktail foyer, personalized with your names, date, and optional floral framing.',
    placeholderPriceLabel: 'From PHP 3,500 (Placeholder)',
    placeholderRatePhp: 3500,
    unitLabel: 'per event',
    inclusions: [
      'Gold or matte-black arched full-length mirror rental',
      'Custom precision-cut vinyl welcome typography',
      'Gold display easel or floor-standing base',
      'Optional silk floral corner accent (customizable)',
    ],
    compatibleAddonIds: ['wed-seating-chart', 'wed-led-monogram', 'wed-intimate-styling'],
    images: [
      img('w-mirror-1', '/images/wed-mirror.svg', 'Selfie mirror with wedding welcome text placeholder'),
      img('w-mirror-2', '/images/wed-seating.svg', 'Coordinating reception signage placeholder'),
    ],
  },
  {
    id: 'wed-seating-chart',
    slug: 'seating-chart',
    title: 'Seating chart',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Custom printed seating board on easel for effortless table guidance.',
    fullDescription:
      'Keep guest arrival smooth and unhurried with a custom-typeset seating chart arranged by table or alphabetically, mounted on a matching easel.',
    placeholderPriceLabel: 'From PHP 2,800 (Placeholder)',
    placeholderRatePhp: 2800,
    unitLabel: 'per board',
    inclusions: [
      'Custom typography layout matching your wedding suite',
      'Foam board or acrylic panel print with gold/wood easel',
      'Up to 15 tables with 2 rounds of layout revisions',
    ],
    compatibleAddonIds: ['wed-selfie-mirror', 'wed-wedding-essentials', 'wed-banners'],
    images: [
      img('w-seat-1', '/images/wed-seating.svg', 'Wedding seating chart on easel placeholder'),
      img('w-seat-2', '/images/wed-stationery.svg', 'Matching stationery typography placeholder'),
    ],
  },
  {
    id: 'wed-banners',
    slug: 'banners',
    title: 'Banners',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Linen, cotton, or acrylic hanging banners for aisles and welcome arches.',
    fullDescription:
      'Minimalist hanging fabric or acrylic banners crafted for welcome corners, photo backdrops, or ceremony quotes.',
    placeholderPriceLabel: 'From PHP 1,800 (Placeholder)',
    placeholderRatePhp: 1800,
    unitLabel: 'per banner',
    inclusions: [
      'Custom lettering on linen fabric or frosted acrylic',
      'Copper pipe or wooden dowel hanging stand option',
      'Custom wording and font pairing',
    ],
    compatibleAddonIds: ['wed-selfie-mirror', 'wed-intimate-styling'],
    images: [
      img('w-ban-1', '/images/corp-stage.svg', 'Event banner backdrop placeholder'),
      img('w-ban-2', '/images/wed-seating.svg', 'Signage lettering placeholder'),
    ],
  },
  {
    id: 'wed-wands',
    slug: 'wands',
    title: 'Wands',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Ceremony exit ribbon and brass-bell wands matched to your motif.',
    fullDescription:
      'Eco-friendly ceremony recessional wands crafted with satin ribbons, wooden dowels, and delicate bells for joyful send-off photos.',
    placeholderPriceLabel: 'From PHP 1,600 / 30 pcs (Placeholder)',
    placeholderRatePhp: 1600,
    unitLabel: 'set of 30',
    inclusions: [
      '30 handcrafted satin ribbon wands with wooden sticks',
      'Optional miniature silver or gold bells',
      'Custom color matching up to 3 ribbon shades',
    ],
    compatibleAddonIds: ['wed-vow-booklets', 'wed-wedding-essentials'],
    images: [
      img('w-wand-1', '/images/wed-vows.svg', 'Ribbon detail wedding accessory placeholder'),
    ],
  },
  {
    id: 'wed-vow-booklets',
    slug: 'vow-booklets',
    title: 'Vow booklets',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Pair of textured keepsake booklets for ceremony vows with silk ribbon.',
    fullDescription:
      'Heirloom-grade cotton or linen cover vow booklets featuring subtle foil or blind-debossed lettering and lined or blank inner spreads.',
    placeholderPriceLabel: 'From PHP 950 / pair (Placeholder)',
    placeholderRatePhp: 950,
    unitLabel: 'per pair',
    inclusions: [
      'Set of 2 booklets (His & Hers or custom titles)',
      '300gsm textured cover stock with satin ribbon tie',
      '120gsm cream inner pages for smooth ink writing',
    ],
    compatibleAddonIds: ['wed-printed-invitations', 'wed-memorial-brooches'],
    images: [
      img('w-vow-1', '/images/wed-vows.svg', 'His and Hers vow booklets placeholder'),
      img('w-vow-2', '/images/wed-stationery.svg', 'Coordinating paper stock placeholder'),
    ],
  },
  {
    id: 'wed-money-envelopes',
    slug: 'money-envelopes',
    title: 'Money envelopes',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Monogrammed cash gift envelopes for sponsors and reception traditions.',
    fullDescription:
      'Custom printed envelopes tailored for Ninong/Ninang gifts, prosperity dance pins, or supplier thank-you envelopes.',
    placeholderPriceLabel: 'From PHP 1,200 / 30 pcs (Placeholder)',
    placeholderRatePhp: 1200,
    unitLabel: 'set of 30',
    inclusions: [
      '30 custom-cut envelopes in motif-matched cardstock',
      'Couple monogram and optional guest name printing',
      'Adhesive seal flap or wax-seal ready finish',
    ],
    compatibleAddonIds: ['wed-printed-invitations', 'wed-entourage-giveaways'],
    images: [
      img('w-env-1', '/images/wed-stationery.svg', 'Monogrammed wedding envelopes placeholder'),
    ],
  },
  {
    id: 'wed-memorial-brooches',
    slug: 'memorial-brooches-pins',
    title: 'Memorial brooches / pins',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Bouquet charms and lapel memorial pins honoring loved ones close to your heart.',
    fullDescription:
      'Delicate vintage-inspired oval or round portrait charms and lapel pins crafted for bridal bouquets, boutonnieres, or memorial table frames.',
    placeholderPriceLabel: 'From PHP 750 / piece (Placeholder)',
    placeholderRatePhp: 750,
    unitLabel: 'per charm/pin',
    inclusions: [
      'Antique gold, silver, or rose-gold metal setting',
      'High-clarity resin-sealed portrait photo print',
      'Presented in a keepsake linen gift box with message card',
    ],
    compatibleAddonIds: ['wed-vow-booklets', 'wed-entourage-giveaways'],
    images: [
      img('w-pin-1', '/images/wed-experiences.svg', 'Keepsake memorial charm placeholder'),
    ],
  },
  {
    id: 'wed-printed-invitations',
    slug: 'printed-invitations',
    title: 'Printed invitations',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Tactile invitation suites on cotton or deckle-edge paper with wax seals.',
    fullDescription:
      'Custom-designed wedding invitation suites printed on archival paper stocks, complete with entourage cards, RSVP details, and hand-stamped wax seals.',
    placeholderPriceLabel: 'From PHP 4,500 / 30 sets (Placeholder)',
    placeholderRatePhp: 4500,
    unitLabel: 'set of 30',
    inclusions: [
      'Main invite card, entourage insert & details card',
      'Pointed-flap or vellum envelope jacket',
      'Custom monogram design & wax seal accent',
    ],
    compatibleAddonIds: ['wed-e-invitations', 'wed-vow-booklets', 'wed-money-envelopes'],
    images: [
      img('w-inv-1', '/images/wed-stationery.svg', 'Printed wedding invitation flatlay placeholder'),
      img('w-inv-2', '/images/custom-sketch.svg', 'Paper stock swatches placeholder'),
    ],
  },
  {
    id: 'wed-e-invitations',
    slug: 'e-invitation-layouts',
    title: 'E-invitation layouts',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Mobile-friendly digital invitation suites and interactive RSVP link graphics.',
    fullDescription:
      'Clean digital save-the-dates and multi-slide e-invites sized for effortless Messenger, Viber, and email sharing with guests abroad or out of town.',
    placeholderPriceLabel: 'From PHP 1,500 (Placeholder)',
    placeholderRatePhp: 1500,
    unitLabel: 'per suite',
    inclusions: [
      'Up to 4 mobile-proportioned invitation cards (PNG & clickable PDF)',
      'Save-the-date & dress code visual guide',
      'QR code or RSVP link graphic integration',
    ],
    compatibleAddonIds: ['wed-printed-invitations', 'wed-seating-chart'],
    images: [
      img('w-einv-1', '/images/wed-stationery.svg', 'Digital invitation layout preview placeholder'),
    ],
  },
  {
    id: 'wed-led-monogram',
    slug: 'led-monograms',
    title: 'LED monograms',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Warm-white custom acrylic LED initials and couple name signage.',
    fullDescription:
      'Dimmable warm-white neon-style LED monogram mounted on clear backing, ready to hang behind your sweetheart table, floral arch, or photobooth backdrop.',
    placeholderPriceLabel: 'From PHP 3,200 (Placeholder)',
    placeholderRatePhp: 3200,
    unitLabel: 'per sign',
    inclusions: [
      'Custom couple initials or surname LED sign (up to 36 in)',
      'Warm-white dimmer controller & concealed power cable',
      'Clear acrylic backing with hanging chain or standoffs',
    ],
    compatibleAddonIds: ['wed-selfie-mirror', 'wed-intimate-styling', 'wed-photobooth'],
    images: [
      img('w-led-1', '/images/rental-monogram.svg', 'Warm LED monogram signage placeholder'),
    ],
  },
  {
    id: 'wed-wedding-essentials',
    slug: 'wedding-essentials',
    title: 'Wedding essentials',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Table numbers, menu cards, place cards, missalettes, and directional signs.',
    fullDescription:
      'All the day-of paper details that pull your tablescape and ceremony flow together cleanly—designed as one unified print kit.',
    placeholderPriceLabel: 'From PHP 2,900 (Placeholder)',
    placeholderRatePhp: 2900,
    unitLabel: 'per kit',
    inclusions: [
      'Table numbers (1–15) & coordinated menu cards',
      'Guest place cards or escort tags',
      'Directional signs (Ceremony, Cocktails, Guestbook)',
    ],
    compatibleAddonIds: ['wed-seating-chart', 'wed-printed-invitations'],
    images: [
      img('w-ess-1', '/images/wed-stationery.svg', 'Wedding day-of stationery kit placeholder'),
      img('w-ess-2', '/images/wed-seating.svg', 'Coordinated table cards placeholder'),
    ],
  },
  {
    id: 'wed-entourage-giveaways',
    slug: 'entourage-sponsor-giveaways',
    title: 'Entourage / sponsor giveaways',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Food & Favors',
    shortDescription: 'Curated boxed gifts with custom monogrammed sleeves and thank-you notes.',
    fullDescription:
      'Thoughtful keepsake boxes for bridesmaids, groomsmen, and principal sponsors—curated and finished with custom ribbons and personalized tags.',
    placeholderPriceLabel: 'From PHP 450 / box (Placeholder)',
    placeholderRatePhp: 450,
    unitLabel: 'per box',
    inclusions: [
      'Rigid keepsake box with personalized belly band or ribbon',
      'Custom thank-you note card per recipient',
      'Curated gift contents customizable to budget',
    ],
    compatibleAddonIds: ['wed-money-envelopes', 'wed-charm-bar'],
    images: [
      img('w-gift-1', '/images/wed-experiences.svg', 'Curated sponsor gift presentation placeholder'),
    ],
  },
  {
    id: 'wed-intimate-styling',
    slug: 'intimate-styling-decor',
    title: 'Intimate styling / decor',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Tasteful foyer vignettes, sweetheart table accents, and floral styling.',
    fullDescription:
      'Designed for intimate Cebu weddings and restaurant receptions—curated candleholders, linen runners, floral pedestals, and welcome corner styling.',
    placeholderPriceLabel: 'From PHP 8,500 (Placeholder)',
    placeholderRatePhp: 8500,
    unitLabel: 'per setup',
    inclusions: [
      'Welcome corner or sweetheart table styling vignette',
      'Candles, runners, pedestals & silk/fresh floral touches',
      'On-site styling team & post-event teardown',
    ],
    compatibleAddonIds: ['wed-selfie-mirror', 'wed-led-monogram', 'wed-banners'],
    images: [
      img('w-sty-1', '/images/other-celebration.svg', 'Intimate wedding tablescape styling placeholder'),
      img('w-sty-2', '/images/wed-mirror.svg', 'Welcome floral vignette placeholder'),
    ],
  },
  {
    id: 'wed-photobooth',
    slug: 'photobooth',
    title: 'Photo booth',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Sleek white open-air studio booth with DSLR optics and instant prints.',
    fullDescription:
      'Our signature minimalist kiosk delivers flattering studio-lit portraits, bespoke photo strip templates, and unlimited instant prints plus instant digital copies.',
    placeholderPriceLabel: 'From PHP 7,500 (Placeholder)',
    placeholderRatePhp: 7500,
    unitLabel: 'for 3 hours',
    inclusions: [
      '3-hour unlimited photo sessions & 4R / strip prints',
      'DSLR camera + professional studio softbox lighting',
      'Custom wedding template design & online gallery',
      '2 friendly booth attendants',
    ],
    compatibleAddonIds: ['wed-interactive-guestbook', 'wed-onsite-printing-souvenirs'],
    images: [
      img('w-pb-1', '/images/hero-studio.svg', 'Minimalist white wedding photobooth placeholder'),
      img('w-pb-2', '/images/bday-strips.svg', 'Instant printed photo strips placeholder'),
    ],
  },
  {
    id: 'wed-interactive-guestbook',
    slug: 'interactive-guestbook',
    title: 'Interactive guestbook',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Photo-strip album + audio/video message corner for lasting guest wishes.',
    fullDescription:
      'Give guests a tactile guestbook corner where instant prints, handwritten notes, and optional audio-guestbook recordings come together effortlessly.',
    placeholderPriceLabel: 'From PHP 4,200 (Placeholder)',
    placeholderRatePhp: 4200,
    unitLabel: 'per event',
    inclusions: [
      'Linen-bound guestbook with archival black/cream pages',
      'Metallic pens, adhesive corners & tabletop instruction sign',
      'Optional retro audio-phone recording station',
    ],
    compatibleAddonIds: ['wed-photobooth', 'wed-onsite-studio'],
    images: [
      img('w-gb-1', '/images/wed-vows.svg', 'Linen-bound wedding guestbook placeholder'),
      img('w-gb-2', '/images/wed-experiences.svg', 'Guestbook corner table placeholder'),
    ],
  },
  {
    id: 'wed-onsite-studio',
    slug: 'onsite-studio',
    title: 'Onsite studio',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Editorial portrait corner with backdrop, dual strobes, and live framing.',
    fullDescription:
      'Elevate reception portraits with an editorial mini-studio: seamless backdrop, dual studio lighting, photographer direction, and high-res guest portraits.',
    placeholderPriceLabel: 'From PHP 11,000 (Placeholder)',
    placeholderRatePhp: 11000,
    unitLabel: 'for 3 hours',
    inclusions: [
      'Seamless studio backdrop & dual professional strobes',
      'Dedicated portrait photographer + lighting assistant',
      'Instant digital download QR & optional printed sleeves',
    ],
    compatibleAddonIds: ['wed-onsite-printing-souvenirs', 'wed-led-monogram'],
    images: [
      img('w-os-1', '/images/hero-studio.svg', 'Onsite portrait studio lighting setup placeholder'),
      img('w-os-2', '/images/corp-stage.svg', 'Clean studio backdrop placeholder'),
    ],
  },
  {
    id: 'wed-charm-bar',
    slug: 'charm-bar',
    title: 'Charm bar',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Interactive bracelet, keychain, and bag-charm customization station.',
    fullDescription:
      'Guests pick their chain, clasps, and curated charms at our styled bar while our team assembles each personalized keepsake on the spot.',
    placeholderPriceLabel: 'From PHP 9,500 / 50 guests (Placeholder)',
    placeholderRatePhp: 9500,
    unitLabel: 'for 50 guests',
    inclusions: [
      'Curated display of 25+ gold & silver charm designs',
      'Chain bracelets, bag clasps, or phone-charm cords',
      'Custom wedding backing cards & 2 assembly attendants',
    ],
    compatibleAddonIds: ['wed-onsite-printing-souvenirs', 'wed-pica-pica'],
    images: [
      img('w-cb-1', '/images/wed-experiences.svg', 'Interactive wedding charm bar station placeholder'),
    ],
  },
  {
    id: 'wed-onsite-printing-souvenirs',
    slug: 'onsite-printing-souvenirs',
    title: 'Onsite printing souvenirs',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Live acrylic photostrip keychains, magnets, and framed keepsakes printed onsite.',
    fullDescription:
      'Turn every guest portrait into a durable keepsake within minutes—clear acrylic photostrip keychains, fridge magnets, or mini polaroid sleeves assembled live.',
    placeholderPriceLabel: 'From PHP 6,800 / 80 pcs (Placeholder)',
    placeholderRatePhp: 6800,
    unitLabel: 'for 80 souvenirs',
    inclusions: [
      'Choice of acrylic photostrip keychains or flat magnets',
      'Live onsite printing & sealing station',
      'Custom event border & couple monogram header',
    ],
    compatibleAddonIds: ['wed-photobooth', 'wed-onsite-studio'],
    images: [
      img('w-ops-1', '/images/hero-keychain.svg', 'Acrylic photostrip keychains printed onsite placeholder'),
      img('w-ops-2', '/images/hero-studio.svg', 'Onsite printing station placeholder'),
    ],
  },
  {
    id: 'wed-pica-pica',
    slug: 'pica-pica',
    title: 'Pica-pica',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Food & Favors',
    shortDescription: 'Styled cocktail-hour grazing table and savory finger-food spread.',
    fullDescription:
      'Keep guests happily mingled between ceremony and reception with a clean, thoughtfully styled grazing and pica-pica table.',
    placeholderPriceLabel: 'From PHP 7,500 / 50 pax (Placeholder)',
    placeholderRatePhp: 7500,
    unitLabel: 'for 50 guests',
    inclusions: [
      'Curated savory bites, cheeses, seasonal fruits & crackers',
      'Tiered ceramic & wood table styling with food labels',
      'Eco-friendly cocktail napkins & serving tongs',
    ],
    compatibleAddonIds: ['wed-crew-meals', 'wed-charm-bar'],
    images: [
      img('w-pp-1', '/images/wed-hospitality.svg', 'Wedding cocktail hour pica-pica table placeholder'),
    ],
  },
  {
    id: 'wed-crew-meals',
    slug: 'crew-meals',
    title: 'Crew meals',
    category: 'weddings',
    kind: 'service',
    subcategory: 'Food & Favors',
    shortDescription: 'Hearty, neatly packed supplier meal boxes delivered on schedule.',
    fullDescription:
      'Take care of your photo, video, HMUA, lights-and-sounds, and coordinator teams with warm packed meals labeled and timed cleanly.',
    placeholderPriceLabel: 'From PHP 220 / box (Placeholder)',
    placeholderRatePhp: 220,
    unitLabel: 'per meal box',
    inclusions: [
      'Choice of 2 main viands, rice, side & bottled water',
      'Clean kraft meal box with utensils & napkin',
      'Scheduled delivery for lunch or dinner call times',
    ],
    compatibleAddonIds: ['wed-pica-pica'],
    images: [
      img('w-cm-1', '/images/wed-hospitality.svg', 'Supplier crew meals service placeholder'),
    ],
  },

  // ============================
  // BIRTHDAYS / DEBUTS
  // ============================
  {
    id: 'bday-pkg-debut-spotlight',
    slug: 'debut-spotlight-package',
    title: 'Debut Spotlight Package',
    category: 'birthdays',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription: 'Photobooth, acrylic photostrip keychains, and custom LED name signage.',
    fullDescription:
      'Everything needed for a modern 18th birthday celebration in Cebu—custom photo templates, keepsake keychains for guests, and a glowing name backdrop.',
    placeholderPriceLabel: 'From PHP 14,500 (Placeholder)',
    placeholderRatePhp: 14500,
    unitLabel: 'per bundle',
    inclusions: [
      '3-hour modern photobooth with custom debut border',
      '80 onsite acrylic photostrip keychains',
      'Custom LED name sign rental + selfie welcome mirror',
    ],
    compatibleAddonIds: ['bday-invitations', 'bday-charm-station'],
    images: [
      img('b-pkg1-a', '/images/bday-strips.svg', 'Debut photostrip celebration placeholder'),
      img('b-pkg1-b', '/images/hero-keychain.svg', 'Photostrip keychains placeholder'),
    ],
    featuredOnHome: true,
  },
  {
    id: 'bday-pkg-milestone-party',
    slug: 'milestone-party-print-booth',
    title: 'Milestone Party Print & Booth',
    category: 'birthdays',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription: 'Welcome signage, digital invite suite, and 3-hour instant print booth.',
    fullDescription:
      'Ideal for 1st birthdays, 7th birthdays, 30ths, or 60th family dinners—combining warm stationery design with instant family portraits.',
    placeholderPriceLabel: 'From PHP 10,800 (Placeholder)',
    placeholderRatePhp: 10800,
    unitLabel: 'per bundle',
    inclusions: [
      'Themed e-invitation + matching printed welcome board',
      '3-hour photobooth with unlimited 4R prints',
      'Custom party hats or thank-you favor tags',
    ],
    compatibleAddonIds: ['bday-pica-pica', 'bday-charm-station'],
    images: [
      img('b-pkg2-a', '/images/bday-cake.svg', 'Milestone birthday celebration placeholder'),
      img('b-pkg2-b', '/images/hero-studio.svg', 'Party photobooth kiosk placeholder'),
    ],
  },
  {
    id: 'bday-invitations',
    slug: 'birthday-invitation-suite',
    title: 'Debut & birthday invitations',
    category: 'birthdays',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Printed foil-accented cards and mobile e-invitations for RSVPs.',
    fullDescription:
      'Custom party invitations in both physical print runs and clean digital formats ready for group chats.',
    placeholderPriceLabel: 'From PHP 2,400 (Placeholder)',
    placeholderRatePhp: 2400,
    unitLabel: 'per 30 sets',
    inclusions: [
      '30 printed invitation cards + envelopes',
      'Matching e-invite image & RSVP link card',
    ],
    compatibleAddonIds: ['bday-pkg-debut-spotlight'],
    images: [
      img('b-inv-1', '/images/wed-stationery.svg', 'Custom invitation suite placeholder'),
    ],
  },
  {
    id: 'bday-charm-station',
    slug: 'birthday-charm-bar',
    title: 'Party charm & keychain bar',
    category: 'birthdays',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Build-your-own charm bracelet or bag tag station for friends.',
    fullDescription:
      'A crowd-favorite party activity where guests customize keepsake charms matched to your celebration theme.',
    placeholderPriceLabel: 'From PHP 7,800 / 40 pax (Placeholder)',
    placeholderRatePhp: 7800,
    unitLabel: 'for 40 guests',
    inclusions: [
      '20+ themed charm options & clasps',
      'Custom backing card with celebrant name',
      'Full bar styling & attendant',
    ],
    compatibleAddonIds: ['bday-pkg-debut-spotlight'],
    images: [
      img('b-cb-1', '/images/wed-experiences.svg', 'Birthday charm bar display placeholder'),
    ],
  },
  {
    id: 'bday-pica-pica',
    slug: 'birthday-grazing-table',
    title: 'Grazing & pica-pica spread',
    category: 'birthdays',
    kind: 'service',
    subcategory: 'Food & Favors',
    shortDescription: 'Light bites and sweet-savory grazing display styled to match your table.',
    fullDescription:
      'Easy finger foods for pre-program mingling or casual house and garden birthday parties.',
    placeholderPriceLabel: 'From PHP 6,500 / 40 pax (Placeholder)',
    placeholderRatePhp: 6500,
    unitLabel: 'for 40 guests',
    inclusions: [
      'Savory pastries, cheeses, fruits & dips',
      'Styled display boards & serving ware',
    ],
    compatibleAddonIds: ['bday-pkg-milestone-party'],
    images: [
      img('b-pp-1', '/images/wed-hospitality.svg', 'Birthday grazing table placeholder'),
    ],
  },

  // ============================
  // CORPORATE
  // ============================
  {
    id: 'corp-pkg-gala-experience',
    slug: 'corporate-gala-experience',
    title: 'Corporate Gala & Launch Package',
    category: 'corporate',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription: 'Branded backdrop wall, onsite studio booth, and custom magnet giveaways.',
    fullDescription:
      'Built for Cebu company anniversaries, awards nights, and brand activations—clean visual branding across physical stage backdrops and instant guest takeaways.',
    placeholderPriceLabel: 'From PHP 22,000 (Placeholder)',
    placeholderRatePhp: 22000,
    unitLabel: 'per event',
    inclusions: [
      '8x8 ft branded backdrop wall installation',
      '4-hour DSLR studio booth with custom brand overlay',
      '150 instant-printed magnetic photo souvenirs',
      'Branded welcome directional signage',
    ],
    compatibleAddonIds: ['corp-event-signage', 'corp-crew-meals'],
    images: [
      img('c-pkg1-a', '/images/corp-stage.svg', 'Branded corporate celebration backdrop placeholder'),
      img('c-pkg1-b', '/images/corp-conference.svg', 'Corporate event hall setup placeholder'),
    ],
    featuredOnHome: true,
  },
  {
    id: 'corp-onsite-studio',
    slug: 'corporate-headshot-studio',
    title: 'Executive & team portrait studio',
    category: 'corporate',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Clean onsite headshot booth for conferences, summits, and company days.',
    fullDescription:
      'Set up a calm, efficient portrait station inside your conference foyer with instant digital delivery for LinkedIn and company directories.',
    placeholderPriceLabel: 'From PHP 12,500 (Placeholder)',
    placeholderRatePhp: 12500,
    unitLabel: 'for 4 hours',
    inclusions: [
      'Neutral backdrop + dual studio strobe setup',
      'Instant QR/email photo delivery per participant',
      'Color-graded digital gallery within 48 hours',
    ],
    compatibleAddonIds: ['corp-event-signage'],
    images: [
      img('c-stu-1', '/images/hero-studio.svg', 'Corporate portrait kiosk placeholder'),
    ],
  },
  {
    id: 'corp-event-signage',
    slug: 'corporate-directional-signages',
    title: 'Event signages & table kits',
    category: 'corporate',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Registration boards, wayfinding signs, program cards, and name badges.',
    fullDescription:
      'Cohesive printed wayfinding, table numbers, stage menus, and VIP name cards aligned with your brand guidelines.',
    placeholderPriceLabel: 'From PHP 4,200 (Placeholder)',
    placeholderRatePhp: 4200,
    unitLabel: 'per kit',
    inclusions: [
      '2 foam/acrylic directional signs on easels',
      'Custom printed program cards or table tents',
      'Brand color & logo pre-press proofing',
    ],
    compatibleAddonIds: ['corp-pkg-gala-experience'],
    images: [
      img('c-sig-1', '/images/corp-conference.svg', 'Corporate signage and conference tables placeholder'),
    ],
  },
  {
    id: 'corp-crew-meals',
    slug: 'corporate-event-crew-meals',
    title: 'Production & crew meal boxes',
    category: 'corporate',
    kind: 'service',
    subcategory: 'Food & Favors',
    shortDescription: 'Individually packed meal boxes for AV, staging, and event organizers.',
    fullDescription:
      'Reliable timed meal delivery for production crews during ingress, showtime, and egress.',
    placeholderPriceLabel: 'From PHP 220 / box (Placeholder)',
    placeholderRatePhp: 220,
    unitLabel: 'per box',
    inclusions: [
      'Hot main meal, rice, side & water bottle',
      'Labeled boxes for quick crew distribution',
    ],
    compatibleAddonIds: ['corp-pkg-gala-experience'],
    images: [
      img('c-cm-1', '/images/wed-hospitality.svg', 'Event hospitality meal service placeholder'),
    ],
  },

  // ============================
  // RENTALS / SIGNAGES
  // ============================
  {
    id: 'rent-pkg-welcome-duo',
    slug: 'welcome-signage-duo-package',
    title: 'Welcome Mirror & Seating Duo',
    category: 'rentals',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription: 'Gold arch mirror + coordinated seating or program board with easels.',
    fullDescription:
      'Pair our two most requested foyer pieces with unified typography and optional floral accents.',
    placeholderPriceLabel: 'From PHP 5,800 (Placeholder)',
    placeholderRatePhp: 5800,
    unitLabel: 'per bundle',
    inclusions: [
      'Full-length gold arch welcome mirror + custom vinyl',
      'Coordinated seating chart or event schedule board',
      '2 matching easels & Metro Cebu delivery',
    ],
    compatibleAddonIds: ['rent-led-sign', 'rent-fabric-banner'],
    images: [
      img('r-pkg1-a', '/images/wed-mirror.svg', 'Gold arch mirror rental placeholder'),
      img('r-pkg1-b', '/images/wed-seating.svg', 'Easel seating chart placeholder'),
    ],
  },
  {
    id: 'rent-led-sign',
    slug: 'custom-led-signage-rental',
    title: 'Custom LED monogram & phrase signs',
    category: 'rentals',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Ready-to-rent phrases and bespoke illuminated initials.',
    fullDescription:
      'Choose from in-stock celebration phrases or commission custom initials for backdrops and photo corners.',
    placeholderPriceLabel: 'From PHP 2,500 (Placeholder)',
    placeholderRatePhp: 2500,
    unitLabel: 'per sign',
    inclusions: [
      'LED sign with dimmer + clear acrylic mount',
      'Extension cord & hanging hardware',
    ],
    compatibleAddonIds: ['rent-pkg-welcome-duo'],
    images: [
      img('r-led-1', '/images/rental-monogram.svg', 'Custom LED monogram sign placeholder'),
    ],
  },
  {
    id: 'rent-fabric-banner',
    slug: 'hanging-linen-acrylic-banners',
    title: 'Linen & acrylic signage banners',
    category: 'rentals',
    kind: 'service',
    subcategory: 'Rentals',
    shortDescription: 'Freestanding copper/wood frames with custom-lettered fabric or acrylic.',
    fullDescription:
      'Soft draped linen banners or crisp frosted acrylic signs tailored for welcome foyers and dessert tables.',
    placeholderPriceLabel: 'From PHP 1,900 (Placeholder)',
    placeholderRatePhp: 1900,
    unitLabel: 'per sign',
    inclusions: [
      'Custom typography cut or printed',
      'Stand rental included',
    ],
    compatibleAddonIds: ['rent-led-sign'],
    images: [
      img('r-ban-1', '/images/corp-stage.svg', 'Event backdrop banner placeholder'),
    ],
  },

  // ============================
  // OTHER CELEBRATIONS
  // ============================
  {
    id: 'other-pkg-intimate-gathering',
    slug: 'intimate-gathering-package',
    title: 'Intimate Gathering Suite',
    category: 'other-celebrations',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription: 'Welcome sign, printed menus, place cards, and instant souvenir prints.',
    fullDescription:
      'Crafted for christenings, bridal showers, golden anniversaries, and rehearsal dinners where personal table details matter.',
    placeholderPriceLabel: 'From PHP 7,200 (Placeholder)',
    placeholderRatePhp: 7200,
    unitLabel: 'per bundle',
    inclusions: [
      'Custom welcome board on tabletop or floor easel',
      'Up to 30 printed menus & personalized place cards',
      '30 instant-printed magnetic keepsakes',
    ],
    compatibleAddonIds: ['other-e-invite', 'other-grazing'],
    images: [
      img('o-pkg1-a', '/images/other-celebration.svg', 'Intimate celebration tablescape placeholder'),
      img('o-pkg1-b', '/images/wed-stationery.svg', 'Menu and place card suite placeholder'),
    ],
  },
  {
    id: 'other-e-invite',
    slug: 'gathering-e-invitation',
    title: 'Christening & shower e-invitations',
    category: 'other-celebrations',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Clean digital invitation cards ready for family & friend group chats.',
    fullDescription:
      'Bespoke illustrated or typographic digital invites tailored for baptisms, showers, and milestone dinners.',
    placeholderPriceLabel: 'From PHP 1,200 (Placeholder)',
    placeholderRatePhp: 1200,
    unitLabel: 'per layout',
    inclusions: [
      'Mobile-sized PNG & PDF invitation cards',
      'Up to 2 revision rounds',
    ],
    compatibleAddonIds: ['other-pkg-intimate-gathering'],
    images: [
      img('o-einv-1', '/images/wed-stationery.svg', 'Celebration invitation layout placeholder'),
    ],
  },
  {
    id: 'other-grazing',
    slug: 'intimate-grazing-box',
    title: 'Small-group grazing table',
    category: 'other-celebrations',
    kind: 'service',
    subcategory: 'Food & Favors',
    shortDescription: 'Artisanal pica-pica board for 20–30 guests.',
    fullDescription:
      'A compact savory grazing setup designed for intimate showers, post-baptism lunches, and private rooms.',
    placeholderPriceLabel: 'From PHP 4,500 / 25 pax (Placeholder)',
    placeholderRatePhp: 4500,
    unitLabel: 'for 25 guests',
    inclusions: [
      'Curated cheeses, cold cuts, fruits & artisanal breads',
      'Styled display setup on site',
    ],
    compatibleAddonIds: ['other-pkg-intimate-gathering'],
    images: [
      img('o-gz-1', '/images/wed-hospitality.svg', 'Intimate grazing spread placeholder'),
    ],
  },

  // ============================
  // CUSTOM REQUESTS
  // ============================
  {
    id: 'custom-pkg-bespoke-concept',
    slug: 'bespoke-event-concept-package',
    title: 'Bespoke Multi-Touchpoint Concept',
    category: 'custom-requests',
    kind: 'package',
    subcategory: 'Packages',
    shortDescription:
      'Custom-developed stationery, signage, and interactive experience built around your moodboard.',
    fullDescription:
      'Ideal when you want one studio handling custom dielines, specialty paper imports, bespoke backdrop carpentry, and synchronized interactive favors.',
    placeholderPriceLabel: 'Custom quote (Placeholder)',
    unitLabel: 'per brief',
    inclusions: [
      'Dedicated concept & moodboard alignment session',
      'Custom paper stock, foil, or acrylic fabrication specs',
      'Coordinated onsite styling & experience execution',
    ],
    compatibleAddonIds: ['custom-print-run', 'custom-experience-station'],
    images: [
      img('cu-pkg1-a', '/images/custom-sketch.svg', 'Bespoke event moodboard and swatches placeholder'),
      img('cu-pkg1-b', '/images/wed-stationery.svg', 'Custom print finishings placeholder'),
    ],
  },
  {
    id: 'custom-print-run',
    slug: 'custom-print-specifications',
    title: 'Custom print & packaging run',
    category: 'custom-requests',
    kind: 'service',
    subcategory: 'Print',
    shortDescription: 'Specialty shapes, letterpress/foil accents, ribbons, or custom box sleeves.',
    fullDescription:
      'Specify non-standard card dimensions, die-cut menus, custom favor boxes, or multilingual stationery runs.',
    placeholderPriceLabel: 'Custom quote (Placeholder)',
    unitLabel: 'per project',
    inclusions: [
      'Custom die-line & physical paper swatch consultation',
      'Digital proof before full production',
    ],
    compatibleAddonIds: ['custom-pkg-bespoke-concept'],
    images: [
      img('cu-pr-1', '/images/custom-sketch.svg', 'Specialty print swatches placeholder'),
    ],
  },
  {
    id: 'custom-experience-station',
    slug: 'custom-interactive-station',
    title: 'Custom interactive guest bar',
    category: 'custom-requests',
    kind: 'service',
    subcategory: 'Experiences',
    shortDescription: 'Personalized postcard bar, stamp station, or custom-branded booth activation.',
    fullDescription:
      'Collaborate with our Cebu team to prototype a unique guest activity—such as a live calligraphy card bar, custom tote stamping, or themed portrait booth.',
    placeholderPriceLabel: 'Custom quote (Placeholder)',
    unitLabel: 'per activation',
    inclusions: [
      'Concept mockup & custom station signage',
      'Dedicated onsite staff & consumables',
    ],
    compatibleAddonIds: ['custom-pkg-bespoke-concept'],
    images: [
      img('cu-ex-1', '/images/wed-experiences.svg', 'Custom guest station setup placeholder'),
    ],
  },
];

export const CATALOG_MAP = new Map<string, CatalogItem>(
  CATALOG_ITEMS.map((item) => [item.id, item])
);

export function getItemsByCategory(slug: CategorySlug): CatalogItem[] {
  return CATALOG_ITEMS.filter((item) => item.category === slug);
}
