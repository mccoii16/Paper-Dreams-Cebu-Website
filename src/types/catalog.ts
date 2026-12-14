export type CategorySlug =
  | 'weddings'
  | 'birthdays'
  | 'corporate'
  | 'rentals'
  | 'other-celebrations'
  | 'custom-requests';

export type OfferingKind = 'package' | 'service';

export type ServiceSubcategory =
  | 'Packages'
  | 'Rentals'
  | 'Print'
  | 'Experiences'
  | 'Food & Favors';

export interface MediaAsset {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  isPlaceholder?: boolean;
}

export interface CatalogItem {
  id: string;
  slug: string;
  title: string;
  category: CategorySlug;
  kind: OfferingKind;
  subcategory: ServiceSubcategory;
  shortDescription: string;
  fullDescription: string;
  placeholderPriceLabel: string;
  placeholderRatePhp?: number;
  unitLabel: string;
  inclusions: string[];
  compatibleAddonIds: string[];
  images: MediaAsset[];
  featuredOnHome?: boolean;
}

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  navLabel: string;
  pageTitle: string;
  subtitle: string;
  description: string;
  heroImage: MediaAsset;
}

export interface InquiryLineItem {
  itemId: string;
  quantity: number;
}

export interface CustomRequestBrief {
  enabled: boolean;
  title: string;
  themeOrMotif: string;
  specs: string;
}

export interface EventDetails {
  eventDate: string;
  venue: string;
  guestCount: string;
  notes: string;
}

export interface InquiryState {
  items: InquiryLineItem[];
  eventDetails: EventDetails;
  customBrief: CustomRequestBrief;
}

export interface EventValidationErrors {
  eventDate?: string;
  venue?: string;
  guestCount?: string;
  items?: string;
}
