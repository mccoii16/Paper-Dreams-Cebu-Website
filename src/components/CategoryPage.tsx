import { useMemo, useState } from 'react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { CATEGORIES_MAP, getItemsByCategory } from '../data/catalog';
import type {
  CatalogItem,
  CategorySlug,
  CustomRequestBrief,
  InquiryLineItem,
  ServiceSubcategory,
} from '../types/catalog';
import { getItemQuantity, getTotalSelectedCount } from '../utils/inquiry';
import { MediaFrame } from './MediaFrame';

interface CategoryPageProps {
  categorySlug: CategorySlug;
  selectedItems: InquiryLineItem[];
  customBrief: CustomRequestBrief;
  onNavigate: (path: string) => void;
  onOpenItem: (item: CatalogItem) => void;
  onToggleItem: (itemId: string) => void;
  onSetQuantity: (itemId: string, quantity: number) => void;
  onSaveCustomBrief: (brief: CustomRequestBrief) => void;
  onOpenInquiry: () => void;
}

type FilterTab = 'All' | ServiceSubcategory;

const SUBCATEGORY_ORDER: FilterTab[] = [
  'All',
  'Packages',
  'Rentals',
  'Print',
  'Experiences',
  'Food & Favors',
];

export function CategoryPage({
  categorySlug,
  selectedItems,
  customBrief,
  onNavigate,
  onOpenItem,
  onToggleItem,
  onSetQuantity,
  onSaveCustomBrief,
  onOpenInquiry,
}: CategoryPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [draftTitle, setDraftTitle] = useState(customBrief.title);
  const [draftMotif, setDraftMotif] = useState(customBrief.themeOrMotif);
  const [draftSpecs, setDraftSpecs] = useState(customBrief.specs);
  const [briefSavedNotice, setBriefSavedNotice] = useState(false);

  const category = CATEGORIES_MAP.get(categorySlug);
  const allItems = useMemo(() => getItemsByCategory(categorySlug), [categorySlug]);

  const availableTabs = useMemo(() => {
    const present = new Set(allItems.map((item) => item.subcategory));
    return SUBCATEGORY_ORDER.filter(
      (tab) => tab === 'All' || present.has(tab as ServiceSubcategory)
    );
  }, [allItems]);

  const effectiveFilter = availableTabs.includes(activeFilter) ? activeFilter : 'All';

  const filteredItems = useMemo(() => {
    if (effectiveFilter === 'All') return allItems;
    return allItems.filter((item) => item.subcategory === effectiveFilter);
  }, [allItems, effectiveFilter]);

  const totalCount = getTotalSelectedCount(selectedItems);

  if (!category) return null;

  const handleCustomBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim() && !draftSpecs.trim()) return;
    onSaveCustomBrief({
      enabled: true,
      title: draftTitle.trim(),
      themeOrMotif: draftMotif.trim(),
      specs: draftSpecs.trim(),
    });
    setBriefSavedNotice(true);
    window.setTimeout(() => setBriefSavedNotice(false), 3000);
  };

  return (
    <main className="bg-white pb-24">
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
          <a
            href="/#occasions"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#occasions');
            }}
            className="text-[#262326] hover:text-[#D85A8A]"
          >
            Celebrations
          </a>
          <span className="text-[#6C676B]" aria-hidden="true">
            /
          </span>
          <span className="font-medium text-[#D85A8A]">{category.name}</span>
        </nav>

        {/* Page Heading */}
        <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-light tracking-tight text-[#D85A8A] sm:text-4xl">
              {category.pageTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-normal text-[#262326]">
              {category.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#6C676B] tabular-nums">
            {allItems.length} {allItems.length === 1 ? 'offering' : 'offerings'} · Placeholder rates
          </p>
        </div>

        {/* Clean underlined filter tabs */}
        <div
          role="tablist"
          aria-label={`Filter ${category.name} offerings`}
          className="mt-7 flex gap-6 overflow-x-auto border-b border-[#EAE6E8]"
        >
          {availableTabs.map((tab) => {
            const isActive = effectiveFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`whitespace-nowrap shrink-0 border-b-2 pb-2.5 text-sm transition-colors ${
                  isActive
                    ? 'border-[#262326] font-medium text-[#262326]'
                    : 'border-transparent font-normal text-[#6C676B] hover:text-[#262326]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Custom Requests Builder Form */}
        {categorySlug === 'custom-requests' && (
          <section className="mt-8 rounded-lg border border-[#EAE6E8] bg-white p-5 sm:p-6">
            <h2 className="text-lg font-light text-[#D85A8A]">
              Add a custom request brief
            </h2>
            <p className="mt-1 text-xs text-[#6C676B]">
              Describe custom stationery dimensions, specialty finishes, or bespoke event setups to include alongside any packages.
            </p>
            <form onSubmit={handleCustomBriefSubmit} className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="custom-brief-title"
                  className="block text-xs font-medium text-[#262326]"
                >
                  What would you like us to create?
                </label>
                <input
                  id="custom-brief-title"
                  type="text"
                  placeholder="e.g. Custom acrylic bar menu + wax-sealed escort cards"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[#EAE6E8] px-3 text-sm text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-brief-motif"
                  className="block text-xs font-medium text-[#262326]"
                >
                  Theme / color motif
                </label>
                <input
                  id="custom-brief-motif"
                  type="text"
                  placeholder="e.g. Sage green, warm ivory, minimalist serif"
                  value={draftMotif}
                  onChange={(e) => setDraftMotif(e.target.value)}
                  className="mt-1.5 h-10 w-full rounded-md border border-[#EAE6E8] px-3 text-sm text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label
                  htmlFor="custom-brief-specs"
                  className="block text-xs font-medium text-[#262326]"
                >
                  Quantities, dimensions, or notes
                </label>
                <textarea
                  id="custom-brief-specs"
                  rows={2}
                  placeholder="e.g. 120 menu cards on textured cotton paper, plus 2 welcome banners..."
                  value={draftSpecs}
                  onChange={(e) => setDraftSpecs(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#EAE6E8] px-3 py-2 text-sm text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-md bg-[#D85A8A] px-5 text-sm font-medium text-white hover:bg-[#C34676]"
                >
                  Save custom brief to inquiry
                </button>
                {briefSavedNotice && (
                  <span className="text-xs font-medium text-[#D85A8A]" role="status">
                    Saved to your inquiry summary
                  </span>
                )}
              </div>
            </form>
          </section>
        )}

        {/* Offerings Grid */}
        <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => {
            const qty = getItemQuantity(selectedItems, item.id);
            const isSelected = qty > 0;
            const cover = item.images[0];

            return (
              <article key={item.id} className="group flex flex-col">
                <div className="relative overflow-hidden rounded-lg border border-[#EAE6E8]">
                  <button
                    type="button"
                    onClick={() => onOpenItem(item)}
                    aria-label={`View details for ${item.title}`}
                    className="block w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D85A8A]"
                  >
                    {cover && (
                      <MediaFrame
                        src={cover.src}
                        alt={cover.alt}
                        aspectClassName="aspect-[4/3]"
                        imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
                        showPlaceholderLabel
                        placeholderLabel="Placeholder photo"
                      />
                    )}
                  </button>

                  {isSelected && (
                    <button
                      type="button"
                      onClick={() => onToggleItem(item.id)}
                      aria-label={`Remove ${item.title} from inquiry`}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[#D85A8A] bg-[#D85A8A] text-white shadow-sm transition-colors hover:bg-[#C34676]"
                    >
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {/* Card text row matching reference */}
                <div className="mt-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenItem(item)}
                      className="text-left text-base font-normal text-[#262326] transition-colors hover:text-[#D85A8A]"
                    >
                      {item.title}
                    </button>
                    <p className="mt-0.5 text-xs text-[#6C676B]">
                      {item.kind === 'package' ? 'Package' : 'Service'} ·{' '}
                      {item.placeholderPriceLabel}
                    </p>
                  </div>

                  {isSelected ? (
                    <div className="inline-flex shrink-0 items-center rounded-full border border-[#EAE6E8] bg-white">
                      <button
                        type="button"
                        onClick={() => onSetQuantity(item.id, qty - 1)}
                        aria-label={`Decrease quantity for ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center text-[#262326] hover:text-[#D85A8A]"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-5 text-center text-xs font-medium tabular-nums text-[#D85A8A]">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSetQuantity(item.id, qty + 1)}
                        aria-label={`Increase quantity for ${item.title}`}
                        className="flex h-8 w-8 items-center justify-center text-[#262326] hover:text-[#D85A8A]"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onToggleItem(item.id)}
                      aria-label={`Add ${item.title} to inquiry`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAE6E8] text-[#262326] transition-colors hover:border-[#D85A8A] hover:text-[#D85A8A]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#6C676B]">
                  {item.shortDescription}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      {/* Bottom Sticky Inquiry Summary Bar matching reference */}
      {(totalCount > 0 || customBrief.enabled) && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#EAE6E8] bg-white/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
            <div className="min-w-0">
              <p className="text-sm font-normal text-[#262326] tabular-nums">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
                {customBrief.enabled ? ' + custom brief' : ''}
              </p>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="text-xs text-[#6C676B] hover:text-[#D85A8A] hover:underline"
              >
                Review selections &amp; event details
              </button>
            </div>

            <div className="flex flex-col items-end shrink-0">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-[#D85A8A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#C34676]"
              >
                <span>Continue in Messenger</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="mt-0.5 hidden text-[11px] text-[#6C676B] sm:block">
                Final quote in chat.
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
