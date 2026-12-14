import type {
  CatalogItem,
  CategoryMeta,
  CategorySlug,
  CustomRequestBrief,
  EventDetails,
  EventValidationErrors,
  InquiryLineItem,
  InquiryState,
} from '../types/catalog';

export const INQUIRY_STORAGE_KEY = 'paper-dreams-cebu:inquiry:v1';

export const EMPTY_EVENT_DETAILS: EventDetails = {
  eventDate: '',
  venue: '',
  guestCount: '',
  notes: '',
};

export const EMPTY_CUSTOM_BRIEF: CustomRequestBrief = {
  enabled: false,
  title: '',
  themeOrMotif: '',
  specs: '',
};

export const INITIAL_INQUIRY_STATE: InquiryState = {
  items: [],
  eventDetails: { ...EMPTY_EVENT_DETAILS },
  customBrief: { ...EMPTY_CUSTOM_BRIEF },
};

export function addOrIncrementItem(
  items: InquiryLineItem[],
  itemId: string,
  delta = 1
): InquiryLineItem[] {
  if (!itemId) return items;
  const existingIndex = items.findIndex((entry) => entry.itemId === itemId);
  if (existingIndex === -1) {
    if (delta <= 0) return items;
    return [...items, { itemId, quantity: delta }];
  }
  const nextQuantity = items[existingIndex].quantity + delta;
  if (nextQuantity <= 0) {
    return items.filter((entry) => entry.itemId !== itemId);
  }
  return items.map((entry, idx) =>
    idx === existingIndex ? { ...entry, quantity: nextQuantity } : entry
  );
}

export function setItemQuantity(
  items: InquiryLineItem[],
  itemId: string,
  quantity: number
): InquiryLineItem[] {
  if (!itemId) return items;
  if (quantity <= 0 || !Number.isFinite(quantity)) {
    return items.filter((entry) => entry.itemId !== itemId);
  }
  const rounded = Math.max(1, Math.floor(quantity));
  const exists = items.some((entry) => entry.itemId === itemId);
  if (!exists) {
    return [...items, { itemId, quantity: rounded }];
  }
  return items.map((entry) =>
    entry.itemId === itemId ? { ...entry, quantity: rounded } : entry
  );
}

export function toggleItemSelection(
  items: InquiryLineItem[],
  itemId: string
): InquiryLineItem[] {
  const exists = items.some((entry) => entry.itemId === itemId);
  if (exists) {
    return items.filter((entry) => entry.itemId !== itemId);
  }
  return [...items, { itemId, quantity: 1 }];
}

export function removeItemFromInquiry(
  items: InquiryLineItem[],
  itemId: string
): InquiryLineItem[] {
  return items.filter((entry) => entry.itemId !== itemId);
}

export function getItemQuantity(items: InquiryLineItem[], itemId: string): number {
  return items.find((entry) => entry.itemId === itemId)?.quantity ?? 0;
}

export function getTotalSelectedCount(items: InquiryLineItem[]): number {
  return items.reduce((sum, entry) => sum + entry.quantity, 0);
}

export function computePlaceholderEstimatePhp(
  items: InquiryLineItem[],
  catalogMap: ReadonlyMap<string, CatalogItem>
): { knownTotal: number; hasCustomOrUnpriced: boolean } {
  let knownTotal = 0;
  let hasCustomOrUnpriced = false;

  for (const line of items) {
    const item = catalogMap.get(line.itemId);
    if (!item) continue;
    if (typeof item.placeholderRatePhp === 'number' && item.placeholderRatePhp > 0) {
      knownTotal += item.placeholderRatePhp * line.quantity;
    } else {
      hasCustomOrUnpriced = true;
    }
  }

  return { knownTotal, hasCustomOrUnpriced };
}

export function validateEventDetails(
  details: EventDetails,
  hasAnySelection: boolean
): EventValidationErrors {
  const errors: EventValidationErrors = {};

  if (!hasAnySelection) {
    errors.items = 'Please select at least one package, service, or custom brief.';
  }

  if (!details.eventDate.trim()) {
    errors.eventDate = 'Please enter your target event date.';
  }

  if (!details.venue.trim()) {
    errors.venue = 'Please enter your Cebu venue or general area.';
  }

  const trimmedGuests = details.guestCount.trim();
  if (!trimmedGuests) {
    errors.guestCount = 'Please enter an estimated guest count.';
  } else {
    const parsed = Number(trimmedGuests);
    if (!Number.isFinite(parsed) || parsed < 1) {
      errors.guestCount = 'Guest count must be at least 1.';
    }
  }

  return errors;
}

export function hasValidationErrors(errors: EventValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatInquirySummary(params: {
  state: InquiryState;
  catalogMap: ReadonlyMap<string, CatalogItem>;
  categoriesMap: ReadonlyMap<CategorySlug, CategoryMeta>;
}): string {
  const { state, catalogMap, categoriesMap } = params;
  const lines: string[] = [
    'Paper Dreams Cebu — Inquiry Summary',
    '-----------------------------------',
  ];

  if (state.items.length > 0) {
    lines.push('Selected Items:');
    const grouped = new Map<CategorySlug, Array<{ item: CatalogItem; quantity: number }>>();

    for (const line of state.items) {
      const item = catalogMap.get(line.itemId);
      if (!item) continue;
      const list = grouped.get(item.category) ?? [];
      list.push({ item, quantity: line.quantity });
      grouped.set(item.category, list);
    }

    for (const [categorySlug, entries] of grouped.entries()) {
      const categoryName = categoriesMap.get(categorySlug)?.name ?? categorySlug;
      lines.push(`• ${categoryName}`);
      for (const { item, quantity } of entries) {
        lines.push(
          `  - ${item.title} (${item.kind === 'package' ? 'Package' : 'Service'}) × ${quantity} [${item.placeholderPriceLabel}]`
        );
      }
    }
  } else {
    lines.push('Selected Items: None selected yet');
  }

  if (state.customBrief.enabled && (state.customBrief.title.trim() || state.customBrief.specs.trim())) {
    lines.push('');
    lines.push('Custom Request Brief:');
    if (state.customBrief.title.trim()) {
      lines.push(`• Request: ${state.customBrief.title.trim()}`);
    }
    if (state.customBrief.themeOrMotif.trim()) {
      lines.push(`• Theme / Motif: ${state.customBrief.themeOrMotif.trim()}`);
    }
    if (state.customBrief.specs.trim()) {
      lines.push(`• Specifications: ${state.customBrief.specs.trim()}`);
    }
  }

  const estimate = computePlaceholderEstimatePhp(state.items, catalogMap);
  if (estimate.knownTotal > 0) {
    lines.push('');
    lines.push(
      `Placeholder Estimate: PHP ${estimate.knownTotal.toLocaleString('en-PH')}${
        estimate.hasCustomOrUnpriced ? ' + custom items' : ''
      } (subject to final confirmation in chat)`
    );
  }

  lines.push('');
  lines.push('Event Details:');
  lines.push(`• Event Date: ${state.eventDetails.eventDate.trim() || 'To be confirmed'}`);
  lines.push(`• Venue / Location: ${state.eventDetails.venue.trim() || 'To be confirmed'}`);
  lines.push(`• Estimated Guests: ${state.eventDetails.guestCount.trim() || 'To be confirmed'}`);
  if (state.eventDetails.notes.trim()) {
    lines.push(`• Notes: ${state.eventDetails.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildMessengerUrl(messengerHandle: string, summaryText: string): string {
  const cleanHandle = messengerHandle.replace(/^@/, '').trim() || 'paperdreamscebu';
  return `https://m.me/${encodeURIComponent(cleanHandle)}?text=${encodeURIComponent(summaryText)}`;
}

export function serializeInquiryState(state: InquiryState): string {
  return JSON.stringify(state);
}

export function deserializeInquiryState(raw: string | null): InquiryState {
  if (!raw) return { ...INITIAL_INQUIRY_STATE, eventDetails: { ...EMPTY_EVENT_DETAILS }, customBrief: { ...EMPTY_CUSTOM_BRIEF } };
  try {
    const parsed = JSON.parse(raw) as Partial<InquiryState>;
    const validItems = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (item): item is InquiryLineItem =>
            typeof item === 'object' &&
            item !== null &&
            typeof item.itemId === 'string' &&
            typeof item.quantity === 'number' &&
            Number.isFinite(item.quantity) &&
            item.quantity > 0
        )
      : [];

    const eventDetails: EventDetails = {
      eventDate: typeof parsed.eventDetails?.eventDate === 'string' ? parsed.eventDetails.eventDate : '',
      venue: typeof parsed.eventDetails?.venue === 'string' ? parsed.eventDetails.venue : '',
      guestCount: typeof parsed.eventDetails?.guestCount === 'string' ? parsed.eventDetails.guestCount : '',
      notes: typeof parsed.eventDetails?.notes === 'string' ? parsed.eventDetails.notes : '',
    };

    const customBrief: CustomRequestBrief = {
      enabled: Boolean(parsed.customBrief?.enabled),
      title: typeof parsed.customBrief?.title === 'string' ? parsed.customBrief.title : '',
      themeOrMotif: typeof parsed.customBrief?.themeOrMotif === 'string' ? parsed.customBrief.themeOrMotif : '',
      specs: typeof parsed.customBrief?.specs === 'string' ? parsed.customBrief.specs : '',
    };

    return { items: validItems, eventDetails, customBrief };
  } catch {
    return { ...INITIAL_INQUIRY_STATE, eventDetails: { ...EMPTY_EVENT_DETAILS }, customBrief: { ...EMPTY_CUSTOM_BRIEF } };
  }
}

export function loadInquiryState(): InquiryState {
  if (typeof window === 'undefined') {
    return deserializeInquiryState(null);
  }
  try {
    return deserializeInquiryState(window.localStorage.getItem(INQUIRY_STORAGE_KEY));
  } catch {
    return deserializeInquiryState(null);
  }
}

export function saveInquiryState(state: InquiryState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(INQUIRY_STORAGE_KEY, serializeInquiryState(state));
  } catch {
    // Storage quota or privacy mode fallback: fail silently without breaking UI
  }
}
