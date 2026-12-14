import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementItem,
  buildMessengerUrl,
  computePlaceholderEstimatePhp,
  deserializeInquiryState,
  formatInquirySummary,
  getTotalSelectedCount,
  hasValidationErrors,
  removeItemFromInquiry,
  serializeInquiryState,
  setItemQuantity,
  toggleItemSelection,
  validateEventDetails,
} from './inquiry';
import type { CatalogItem, CategoryMeta, CategorySlug } from '../types/catalog';

const mockCatalog = new Map<string, CatalogItem>([
  [
    'wed-selfie-mirror',
    {
      id: 'wed-selfie-mirror',
      slug: 'selfie-mirror',
      title: 'Selfie mirror',
      category: 'weddings',
      kind: 'service',
      subcategory: 'Rentals',
      shortDescription: 'Full-length gold arch mirror with custom vinyl welcome text.',
      fullDescription: 'Full-length gold arch mirror.',
      placeholderPriceLabel: 'From PHP 3,500 (Placeholder)',
      placeholderRatePhp: 3500,
      unitLabel: 'per event',
      inclusions: ['Gold arched mirror', 'Custom decal'],
      compatibleAddonIds: [],
      images: [],
    },
  ],
  [
    'bday-photobooth',
    {
      id: 'bday-photobooth',
      slug: 'bday-photobooth',
      title: 'Birthday photobooth',
      category: 'birthdays',
      kind: 'package',
      subcategory: 'Packages',
      shortDescription: '3-hour photobooth package.',
      fullDescription: '3-hour photobooth package.',
      placeholderPriceLabel: 'From PHP 7,500 (Placeholder)',
      placeholderRatePhp: 7500,
      unitLabel: 'per event',
      inclusions: ['Unlimited prints'],
      compatibleAddonIds: [],
      images: [],
    },
  ],
  [
    'custom-concept',
    {
      id: 'custom-concept',
      slug: 'custom-concept',
      title: 'Bespoke styling',
      category: 'custom-requests',
      kind: 'service',
      subcategory: 'Experiences',
      shortDescription: 'Custom quote.',
      fullDescription: 'Custom quote.',
      placeholderPriceLabel: 'Custom quote (Placeholder)',
      unitLabel: 'per brief',
      inclusions: ['Design consult'],
      compatibleAddonIds: [],
      images: [],
    },
  ],
]);

const mockCategories = new Map<CategorySlug, CategoryMeta>([
  [
    'weddings',
    {
      slug: 'weddings',
      name: 'Weddings',
      navLabel: 'Weddings',
      pageTitle: 'Wedding collection',
      subtitle: 'Choose the details that suit your day.',
      description: 'Wedding services',
      heroImage: { id: 'h1', src: '/images/wed-mirror.svg', alt: 'Wedding' },
    },
  ],
  [
    'birthdays',
    {
      slug: 'birthdays',
      name: 'Birthdays & Debuts',
      navLabel: 'Birthdays / Debuts',
      pageTitle: 'Birthdays & debuts',
      subtitle: 'Details for milestone parties.',
      description: 'Birthday services',
      heroImage: { id: 'h2', src: '/images/bday-strips.svg', alt: 'Birthday' },
    },
  ],
]);

test('add, set quantity, toggle, and remove items cleanly', () => {
  let items = addOrIncrementItem([], 'wed-selfie-mirror', 1);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 1);

  items = addOrIncrementItem(items, 'wed-selfie-mirror', 2);
  assert.equal(items[0].quantity, 3);

  items = setItemQuantity(items, 'wed-selfie-mirror', 2);
  assert.equal(items[0].quantity, 2);

  items = toggleItemSelection(items, 'bday-photobooth');
  assert.equal(getTotalSelectedCount(items), 3);

  items = removeItemFromInquiry(items, 'wed-selfie-mirror');
  assert.equal(items.length, 1);
  assert.equal(items[0].itemId, 'bday-photobooth');
});

test('computes placeholder totals across priced and custom items', () => {
  const estimate = computePlaceholderEstimatePhp(
    [
      { itemId: 'wed-selfie-mirror', quantity: 2 },
      { itemId: 'custom-concept', quantity: 1 },
    ],
    mockCatalog
  );
  assert.equal(estimate.knownTotal, 7000);
  assert.equal(estimate.hasCustomOrUnpriced, true);
});

test('validates required event details without bypassing empty inputs', () => {
  const emptyErrors = validateEventDetails(
    { eventDate: '', venue: '   ', guestCount: '0', notes: '' },
    false
  );
  assert.equal(hasValidationErrors(emptyErrors), true);
  assert.ok(emptyErrors.items);
  assert.ok(emptyErrors.eventDate);
  assert.ok(emptyErrors.venue);
  assert.ok(emptyErrors.guestCount);

  const validErrors = validateEventDetails(
    { eventDate: '2026-12-12', venue: 'Chateau de Busay, Cebu', guestCount: '120', notes: '' },
    true
  );
  assert.equal(hasValidationErrors(validErrors), false);
});

test('formats inquiry summary and messenger URL across multiple categories', () => {
  const state = {
    items: [
      { itemId: 'wed-selfie-mirror', quantity: 1 },
      { itemId: 'bday-photobooth', quantity: 1 },
    ],
    eventDetails: {
      eventDate: '2026-12-19',
      venue: 'Shangri-La Mactan, Cebu',
      guestCount: '150',
      notes: 'Blush and ivory palette',
    },
    customBrief: {
      enabled: false,
      title: '',
      themeOrMotif: '',
      specs: '',
    },
  };

  const summary = formatInquirySummary({
    state,
    catalogMap: mockCatalog,
    categoriesMap: mockCategories,
  });

  assert.match(summary, /Paper Dreams Cebu — Inquiry Summary/);
  assert.match(summary, /Weddings/);
  assert.match(summary, /Selfie mirror/);
  assert.match(summary, /Birthdays & Debuts/);
  assert.match(summary, /PHP 11,000/);
  assert.match(summary, /Shangri-La Mactan, Cebu/);

  const url = buildMessengerUrl('paperdreamscebu', summary);
  assert.ok(url.startsWith('https://m.me/paperdreamscebu?text='));
  assert.ok(url.includes('Selfie%20mirror'));
});

test('serializes and deserializes persisted inquiry state safely', () => {
  const original = {
    items: [{ itemId: 'wed-selfie-mirror', quantity: 2 }],
    eventDetails: {
      eventDate: '2027-01-15',
      venue: 'Nustar Resort Cebu',
      guestCount: '100',
      notes: 'Afternoon ceremony',
    },
    customBrief: {
      enabled: true,
      title: 'Custom crest',
      themeOrMotif: 'Minimalist botanical',
      specs: 'Gold foil on cotton stock',
    },
  };
  const serialized = serializeInquiryState(original);
  const restored = deserializeInquiryState(serialized);
  assert.deepEqual(restored, original);

  const corrupted = deserializeInquiryState('{invalid-json');
  assert.equal(corrupted.items.length, 0);
});
