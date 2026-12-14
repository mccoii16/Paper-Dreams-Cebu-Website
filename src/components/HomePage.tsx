import { useState } from 'react';
import { ArrowRight, Check, Plus } from 'lucide-react';
import { CATEGORIES, CATALOG_ITEMS } from '../data/catalog';
import {
  CLIENT_COUNT_PLACEHOLDERS,
  PREVIOUS_WORK_ITEMS,
  SITE_CONFIG,
  TESTIMONIAL_PLACEHOLDERS,
} from '../data/siteConfig';
import type { CatalogItem, CategorySlug, InquiryLineItem } from '../types/catalog';
import { getItemQuantity } from '../utils/inquiry';
import { MediaFrame } from './MediaFrame';

interface HomePageProps {
  selectedItems: InquiryLineItem[];
  onNavigate: (path: string) => void;
  onOpenItem: (item: CatalogItem) => void;
  onToggleItem: (itemId: string) => void;
  onOpenInquiry: () => void;
}

export function HomePage({
  selectedItems,
  onNavigate,
  onOpenItem,
  onToggleItem,
  onOpenInquiry,
}: HomePageProps) {
  const [activeOccasionTab, setActiveOccasionTab] =
    useState<CategorySlug>('weddings');

  const featuredPrimary = CATEGORIES.slice(0, 3);
  const featuredSecondary = CATEGORIES.slice(3);

  const occasionOfferings = CATALOG_ITEMS.filter(
    (item) => item.category === activeOccasionTab
  ).slice(0, 3);

  return (
    <main className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <h1 className="max-w-md text-balance text-3xl font-light leading-[1.15] tracking-tight text-[#D85A8A] sm:text-[42px]">
              Made for your occasion.
            </h1>
            <p className="mt-4 max-w-sm text-base font-normal leading-relaxed text-[#262326]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-2 text-xs text-[#6C676B]">
              Serving weddings, debuts, and corporate celebrations across Cebu.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  const target = document.getElementById('occasions');
                  target?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#D85A8A] px-6 text-sm font-medium text-white transition-colors hover:bg-[#C34676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D85A8A]"
              >
                <span>Explore services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/weddings')}
                className="inline-flex h-11 items-center text-sm font-normal text-[#262326] transition-colors hover:text-[#D85A8A]"
              >
                Browse wedding collection →
              </button>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-lg border border-[#EAE6E8]">
              <MediaFrame
                src="/images/hero-studio.svg"
                alt="Placeholder photo of a modern white photobooth kiosk beside floral arrangements and studio lighting"
                aspectClassName="aspect-[16/10]"
                showPlaceholderLabel
                placeholderLabel="Sample studio setup (Placeholder)"
              />
            </div>
            {/* Inset accent card matching reference */}
            <div className="mt-4 w-36 rotate-2 rounded-lg border border-[#EAE6E8] bg-white p-1.5 shadow-sm sm:absolute sm:-bottom-5 sm:right-6 sm:mt-0 sm:w-44">
              <MediaFrame
                src="/images/hero-keychain.svg"
                alt="Placeholder photo of acrylic photostrip keychain souvenirs"
                aspectClassName="aspect-[4/5]"
                className="rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PREVIOUS-WORK PHOTOS (Selected celebrations) */}
      <section
        id="our-work"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#EAE6E8] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2 className="text-2xl font-light tracking-tight text-[#D85A8A] sm:text-[28px]">
            Selected celebrations
          </h2>
          <p className="text-xs text-[#6C676B]">
            Sample gallery placeholders · Replace with verified event photography
          </p>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-3">
          {PREVIOUS_WORK_ITEMS.map((work) => (
            <button
              key={work.id}
              type="button"
              onClick={() => onNavigate(`/${work.categorySlug}`)}
              className="group text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A]"
            >
              <div className="overflow-hidden rounded-lg border border-[#EAE6E8]">
                <MediaFrame
                  src={work.image}
                  alt={work.alt}
                  aspectClassName="aspect-[4/3]"
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
                  showPlaceholderLabel
                  placeholderLabel={work.venueNote}
                />
              </div>
              <p className="mt-3 text-center text-sm font-normal text-[#262326] transition-colors group-hover:text-[#D85A8A]">
                {work.title}
              </p>
              <p className="mt-0.5 text-center text-xs text-[#6C676B]">
                {work.subtitle}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* 3. PACKAGES BY OCCASION */}
      <section
        id="occasions"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#EAE6E8] px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2 className="text-2xl font-light tracking-tight text-[#D85A8A] sm:text-[28px]">
            Explore by occasion
          </h2>
          <p className="text-xs text-[#6C676B]">
            Open any category to select packages or individual details
          </p>
        </div>

        {/* Primary 3 occasion cards */}
        <div className="mt-7 grid gap-6 sm:grid-cols-3">
          {featuredPrimary.map((category) => (
            <a
              key={category.slug}
              href={`/${category.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/${category.slug}`);
              }}
              className="group relative overflow-hidden rounded-lg border border-[#EAE6E8] bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A]"
            >
              <MediaFrame
                src={category.heroImage.src}
                alt={category.heroImage.alt}
                aspectClassName="aspect-[16/10]"
                imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <div className="flex items-center justify-between border-t border-[#EAE6E8] px-4 py-3">
                <span className="text-sm font-normal text-[#262326] transition-colors group-hover:text-[#D85A8A]">
                  {category.name}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-[#262326] transition-transform group-hover:translate-x-0.5 group-hover:text-[#D85A8A]"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>

        {/* Secondary 3 occasion cards */}
        <div className="mt-5 grid gap-6 sm:grid-cols-3">
          {featuredSecondary.map((category) => (
            <a
              key={category.slug}
              href={`/${category.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/${category.slug}`);
              }}
              className="group flex items-center justify-between rounded-lg border border-[#EAE6E8] bg-white px-4 py-3.5 transition-colors hover:border-[#D85A8A]/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A]"
            >
              <div className="min-w-0 pr-3">
                <p className="text-sm font-normal text-[#262326] group-hover:text-[#D85A8A]">
                  {category.name}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#6C676B]">
                  {category.subtitle}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 text-[#6C676B] transition-transform group-hover:translate-x-0.5 group-hover:text-[#D85A8A]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        {/* Curated packages & services preview by occasion */}
        <div className="mt-12 border-t border-[#EAE6E8] pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="text-lg font-light text-[#262326]">
                Featured packages &amp; details by occasion
              </h3>
              <p className="mt-0.5 text-xs text-[#6C676B]">
                Preview offerings and add directly to your inquiry, or open the full category page.
              </p>
            </div>
            <a
              href={`/${activeOccasionTab}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/${activeOccasionTab}`);
              }}
              className="whitespace-nowrap text-xs font-medium text-[#D85A8A] hover:underline"
            >
              View all in {CATEGORIES.find((c) => c.slug === activeOccasionTab)?.name} →
            </a>
          </div>

          <div
            role="tablist"
            aria-label="Filter featured packages by occasion"
            className="mt-5 flex gap-5 overflow-x-auto border-b border-[#EAE6E8]"
          >
            {CATEGORIES.map((category) => {
              const isActive = category.slug === activeOccasionTab;
              return (
                <button
                  key={category.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveOccasionTab(category.slug)}
                  className={`whitespace-nowrap shrink-0 border-b-2 pb-2.5 text-sm transition-colors ${
                    isActive
                      ? 'border-[#262326] font-medium text-[#262326]'
                      : 'border-transparent font-normal text-[#6C676B] hover:text-[#262326]'
                  }`}
                >
                  {category.navLabel}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {occasionOfferings.map((item) => {
              const qty = getItemQuantity(selectedItems, item.id);
              const isSelected = qty > 0;
              const cover = item.images[0];
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-lg border border-[#EAE6E8] bg-white p-3.5"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenItem(item)}
                      className="block w-full overflow-hidden rounded-md text-left"
                    >
                      {cover && (
                        <MediaFrame
                          src={cover.src}
                          alt={cover.alt}
                          aspectClassName="aspect-[4/3]"
                          showPlaceholderLabel
                          placeholderLabel="Placeholder photo"
                        />
                      )}
                    </button>
                    <div className="mt-3 flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenItem(item)}
                        className="text-left text-sm font-medium text-[#262326] hover:text-[#D85A8A]"
                      >
                        {item.title}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleItem(item.id)}
                        aria-label={
                          isSelected
                            ? `Remove ${item.title} from inquiry`
                            : `Add ${item.title} to inquiry`
                        }
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-[#D85A8A] bg-[#D85A8A] text-white'
                            : 'border-[#EAE6E8] bg-white text-[#262326] hover:border-[#D85A8A] hover:text-[#D85A8A]'
                        }`}
                      >
                        {isSelected ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-[#6C676B]">
                      {item.kind === 'package' ? 'Package' : 'Service'} ·{' '}
                      {item.placeholderPriceLabel}
                    </p>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#6C676B]">
                      {item.shortDescription}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLIENT-COUNT PLACEHOLDER */}
      <section className="mx-auto max-w-6xl border-t border-[#EAE6E8] px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2 className="text-lg font-light text-[#262326]">
            Studio track record
          </h2>
          <span className="text-xs text-[#6C676B]">
            Client figures shown below are editable placeholders
          </span>
        </div>

        <div className="mt-6 grid divide-y divide-[#EAE6E8] border-y border-[#EAE6E8] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {CLIENT_COUNT_PLACEHOLDERS.map((metric) => (
            <div key={metric.id} className="py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0">
              <p className="text-3xl font-light tracking-tight text-[#D85A8A] tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-normal text-[#262326]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-[#6C676B]">{metric.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIAL PLACEHOLDERS */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
          <h2 className="text-2xl font-light tracking-tight text-[#D85A8A]">
            Client notes
          </h2>
          <span className="text-xs text-[#6C676B]">
            Sample review placeholders · Awaiting verified client quotes
          </span>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-3">
          {TESTIMONIAL_PLACEHOLDERS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-[#EAE6E8] bg-white p-5"
            >
              <blockquote className="text-sm font-normal leading-relaxed text-[#262326]">
                {review.quote}
              </blockquote>
              <figcaption className="mt-5 border-t border-[#EAE6E8] pt-3">
                <p className="text-xs font-medium text-[#262326]">
                  {review.clientName}
                </p>
                <p className="mt-0.5 text-xs text-[#6C676B]">
                  {review.occasion} · {review.venue} · {review.placeholderTag}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section
        id="contact"
        className="mx-auto max-w-6xl scroll-mt-20 border-t border-[#EAE6E8] px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-xl font-normal text-[#262326]">
              Have something in mind?
            </h2>
            <p className="mt-1 text-sm text-[#6C676B]">
              {SITE_CONFIG.studioArea} · {SITE_CONFIG.responseHours}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-[#D85A8A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#C34676]"
            >
              <span>Review inquiry &amp; chat</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-1.5 text-sm font-normal text-[#262326] transition-colors hover:text-[#D85A8A]"
            >
              <span>Let&apos;s talk on Facebook</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
