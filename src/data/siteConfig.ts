export interface PreviousWorkItem {
  id: string;
  title: string;
  subtitle: string;
  categorySlug:
    | 'weddings'
    | 'birthdays'
    | 'corporate'
    | 'rentals'
    | 'other-celebrations'
    | 'custom-requests';
  image: string;
  alt: string;
  venueNote: string;
}

export interface ClientMetricPlaceholder {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  clientName: string;
  occasion: string;
  venue: string;
  placeholderTag: string;
}

export const SITE_CONFIG = {
  brandName: 'paper dreams',
  brandLocation: 'CEBU',
  tagline: 'Event experiences, print & thoughtful details.',
  messengerHandle: 'paperdreamscebu', // Editable placeholder Messenger handle
  facebookUrl: 'https://www.facebook.com/paperdreamscebu', // Editable placeholder Facebook URL
  contactEmail: 'hello@paperdreamscebu.example', // Editable placeholder email
  studioArea: 'Cebu City & Mactan, Cebu',
  responseHours: 'Daily, 9:00 AM – 7:00 PM PHT (Placeholder hours)',
  placeholderNotice:
    'Sample gallery notice: Prices, preview photos, client counts, and reviews shown here are editable placeholders. Final quotes and availability are confirmed directly in Messenger.',
};

export const PREVIOUS_WORK_ITEMS: PreviousWorkItem[] = [
  {
    id: 'work-weddings',
    title: 'Weddings',
    subtitle: 'Gold arch welcome mirror & floral ceremony styling',
    categorySlug: 'weddings',
    image: '/images/wed-mirror.svg',
    alt: 'Placeholder photo of a gold arch wedding welcome selfie mirror framed with white florals',
    venueNote: 'Sample gallery · Placeholder photo',
  },
  {
    id: 'work-birthdays',
    title: 'Birthdays',
    subtitle: 'Instant photostrip prints & milestone party favors',
    categorySlug: 'birthdays',
    image: '/images/bday-strips.svg',
    alt: 'Placeholder photo of friends holding custom birthday photostrips',
    venueNote: 'Sample gallery · Placeholder photo',
  },
  {
    id: 'work-corporate',
    title: 'Corporate events',
    subtitle: 'Branded stage backdrop, signage & live studio booth',
    categorySlug: 'corporate',
    image: '/images/corp-stage.svg',
    alt: 'Placeholder photo of a minimalist corporate celebration stage backdrop with florals',
    venueNote: 'Sample gallery · Placeholder photo',
  },
];

export const CLIENT_COUNT_PLACEHOLDERS: ClientMetricPlaceholder[] = [
  {
    id: 'metric-events',
    value: '180+',
    label: 'Celebrations styled & printed',
    note: 'Placeholder figure · Editable',
  },
  {
    id: 'metric-souvenirs',
    value: '14,000+',
    label: 'Custom prints & keepsakes crafted',
    note: 'Placeholder figure · Editable',
  },
  {
    id: 'metric-coverage',
    value: 'Metro Cebu',
    label: 'City, Mactan & resort venues served',
    note: 'Sample service area',
  },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialPlaceholder[] = [
  {
    id: 'review-1',
    quote:
      '“Our vow booklets, welcome mirror, and photobooth prints all matched effortlessly. Guests kept their keychains all night.”',
    clientName: 'Camille & Paolo R.',
    occasion: 'Garden Wedding',
    venue: 'Busay, Cebu',
    placeholderTag: 'Placeholder review',
  },
  {
    id: 'review-2',
    quote:
      '“Easy coordination from moodboard to setup. The charm bar and instant strips were the busiest corners of our daughter’s debut.”',
    clientName: 'Marga S.',
    occasion: '18th Debut Celebration',
    venue: 'Lahug, Cebu City',
    placeholderTag: 'Placeholder review',
  },
  {
    id: 'review-3',
    quote:
      '“Clean corporate branding on the photo backdrop and fast onsite printing for 200+ team members during our year-end dinner.”',
    clientName: 'Henrik T.',
    occasion: 'Annual Company Gala',
    venue: 'Mactan Resort, Cebu',
    placeholderTag: 'Placeholder review',
  },
];
