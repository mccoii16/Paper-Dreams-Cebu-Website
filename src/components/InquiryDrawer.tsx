import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Minus, Plus, Trash2, X } from 'lucide-react';
import type {
  EventDetails,
  EventValidationErrors,
  InquiryLineItem,
  InquiryState,
} from '../types/catalog';
import { CATALOG_MAP, CATEGORIES_MAP } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  buildMessengerUrl,
  computePlaceholderEstimatePhp,
  formatInquirySummary,
  getTotalSelectedCount,
  hasValidationErrors,
  validateEventDetails,
} from '../utils/inquiry';
import { MediaFrame } from './MediaFrame';

interface InquiryDrawerProps {
  isOpen: boolean;
  inquiryState: InquiryState;
  onClose: () => void;
  onSetQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearAll: () => void;
  onUpdateEventDetails: (patch: Partial<EventDetails>) => void;
  onClearCustomBrief: () => void;
  onNavigate: (path: string) => void;
}

export function InquiryDrawer({
  isOpen,
  inquiryState,
  onClose,
  onSetQuantity,
  onRemoveItem,
  onClearAll,
  onUpdateEventDetails,
  onClearCustomBrief,
  onNavigate,
}: InquiryDrawerProps) {
  const [errors, setErrors] = useState<EventValidationErrors>({});
  const [copied, setCopied] = useState(false);
  const [messengerReady, setMessengerReady] = useState(false);
  const [showPlainPreview, setShowPlainPreview] = useState(false);
  const handoffRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setMessengerReady(false);
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (messengerReady || showPlainPreview) {
      handoffRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messengerReady, showPlainPreview]);

  if (!isOpen) return null;

  const { items, eventDetails, customBrief } = inquiryState;
  const totalCount = getTotalSelectedCount(items);
  const hasCustomContent =
    customBrief.enabled &&
    Boolean(customBrief.title.trim() || customBrief.specs.trim());
  const hasAnySelection = items.length > 0 || hasCustomContent;

  const estimate = computePlaceholderEstimatePhp(items, CATALOG_MAP);
  const summaryText = formatInquirySummary({
    state: inquiryState,
    catalogMap: CATALOG_MAP,
    categoriesMap: CATEGORIES_MAP,
  });
  const messengerUrl = buildMessengerUrl(SITE_CONFIG.messengerHandle, summaryText);

  const handleCopySummary = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(summaryText);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 3000);
        return;
      }
    } catch {
      // Fallback below opens plain-text summary box for manual selection
    }
    setShowPlainPreview(true);
  };

  const handleContinueMessenger = () => {
    const validation = validateEventDetails(eventDetails, hasAnySelection);
    setErrors(validation);
    if (hasValidationErrors(validation)) {
      setMessengerReady(false);
      return;
    }
    setMessengerReady(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#262326]/35 backdrop-blur-[1px]"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-drawer-title"
        className="flex h-full w-full max-w-xl flex-col border-l border-[#EAE6E8] bg-white shadow-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAE6E8] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="inquiry-drawer-title"
              className="text-xl font-light tracking-tight text-[#D85A8A]"
            >
              Your inquiry
            </h2>
            <p className="text-xs text-[#6C676B] tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} selected across occasions
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#6C676B] hover:bg-[#F7F4F5] hover:text-[#262326]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Selected Items */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-[#262326]">
                Selected packages &amp; services
              </h3>
              {hasAnySelection && (
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
                    setErrors({});
                    setMessengerReady(false);
                  }}
                  className="text-xs text-[#6C676B] hover:text-[#D85A8A] hover:underline"
                >
                  Clear all
                </button>
              )}
            </div>

            {errors.items && (
              <p role="alert" className="mt-2 text-xs text-[#B42318]">
                {errors.items}
              </p>
            )}

            {!hasAnySelection ? (
              <div className="mt-4 rounded-lg border border-[#EAE6E8] p-6 text-center">
                <p className="text-sm text-[#262326]">Your inquiry list is empty.</p>
                <p className="mt-1 text-xs text-[#6C676B]">
                  Browse Weddings, Birthdays, Corporate, or Rentals to combine details into one chat summary.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('/weddings');
                  }}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#D85A8A] px-4 py-2 text-xs font-medium text-white hover:bg-[#C34676]"
                >
                  <span>Browse Wedding collection</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <ul className="mt-3 divide-y divide-[#EAE6E8] border-y border-[#EAE6E8]">
                {items.map((line: InquiryLineItem) => {
                  const item = CATALOG_MAP.get(line.itemId);
                  if (!item) return null;
                  const catName = CATEGORIES_MAP.get(item.category)?.name ?? item.category;
                  const thumb = item.images[0];
                  return (
                    <li
                      key={item.id}
                      className="flex items-center gap-3.5 py-3.5"
                    >
                      {thumb && (
                        <MediaFrame
                          src={thumb.src}
                          alt={thumb.alt}
                          aspectClassName="aspect-[4/3]"
                          className="w-16 shrink-0 rounded border border-[#EAE6E8]"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-normal text-[#262326]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6C676B]">
                          {catName} · {item.placeholderPriceLabel}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <div className="inline-flex items-center rounded border border-[#EAE6E8]">
                          <button
                            type="button"
                            onClick={() => onSetQuantity(item.id, line.quantity - 1)}
                            aria-label={`Decrease quantity for ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center text-[#262326] hover:bg-[#F7F4F5]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-7 text-center text-xs font-medium tabular-nums">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onSetQuantity(item.id, line.quantity + 1)}
                            aria-label={`Increase quantity for ${item.title}`}
                            className="flex h-8 w-8 items-center justify-center text-[#262326] hover:bg-[#F7F4F5]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded text-[#6C676B] hover:bg-[#F7F4F5] hover:text-[#262326]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {/* Custom request brief summary if present */}
            {hasCustomContent && (
              <div className="mt-4 rounded-lg border border-[#EAE6E8] p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#D85A8A]">
                      Custom request brief included
                    </p>
                    {customBrief.title && (
                      <p className="mt-1 text-sm text-[#262326]">{customBrief.title}</p>
                    )}
                    {customBrief.themeOrMotif && (
                      <p className="text-xs text-[#6C676B]">
                        Motif: {customBrief.themeOrMotif}
                      </p>
                    )}
                    {customBrief.specs && (
                      <p className="mt-1 text-xs text-[#6C676B]">{customBrief.specs}</p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={onClearCustomBrief}
                    aria-label="Remove custom request brief"
                    className="text-xs text-[#6C676B] hover:text-[#262326]"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}

            {/* Placeholder estimate line */}
            {estimate.knownTotal > 0 && (
              <div className="mt-4 flex items-baseline justify-between border-b border-[#EAE6E8] pb-4">
                <span className="text-xs text-[#6C676B]">
                  Placeholder estimate (final quote in chat)
                </span>
                <span className="text-sm font-medium tabular-nums text-[#262326]">
                  PHP {estimate.knownTotal.toLocaleString('en-PH')}
                  {estimate.hasCustomOrUnpriced ? ' + custom' : ''}
                </span>
              </div>
            )}
          </div>

          {/* Event Details Form */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-[#262326]">Event details</h3>
            <p className="mt-0.5 text-xs text-[#6C676B]">
              Saved automatically on this device so you can keep browsing.
            </p>

            <div className="mt-4 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inquiry-event-date"
                    className="block text-xs font-medium text-[#262326]"
                  >
                    Event date <span className="text-[#D85A8A]">*</span>
                  </label>
                  <input
                    id="inquiry-event-date"
                    type="date"
                    value={eventDetails.eventDate}
                    onChange={(e) => {
                      onUpdateEventDetails({ eventDate: e.target.value });
                      if (errors.eventDate) {
                        setErrors((prev) => ({ ...prev, eventDate: undefined }));
                      }
                    }}
                    className="mt-1.5 h-10 w-full rounded-md border border-[#EAE6E8] bg-white px-3 text-sm text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                  />
                  {errors.eventDate && (
                    <p className="mt-1 text-xs text-[#B42318]">{errors.eventDate}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="inquiry-guest-count"
                    className="block text-xs font-medium text-[#262326]"
                  >
                    Estimated guests <span className="text-[#D85A8A]">*</span>
                  </label>
                  <input
                    id="inquiry-guest-count"
                    type="number"
                    min={1}
                    inputMode="numeric"
                    placeholder="e.g. 100"
                    value={eventDetails.guestCount}
                    onChange={(e) => {
                      onUpdateEventDetails({ guestCount: e.target.value });
                      if (errors.guestCount) {
                        setErrors((prev) => ({ ...prev, guestCount: undefined }));
                      }
                    }}
                    className="mt-1.5 h-10 w-full rounded-md border border-[#EAE6E8] bg-white px-3 text-sm tabular-nums text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                  />
                  {errors.guestCount && (
                    <p className="mt-1 text-xs text-[#B42318]">{errors.guestCount}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-venue"
                  className="block text-xs font-medium text-[#262326]"
                >
                  Venue or location in Cebu <span className="text-[#D85A8A]">*</span>
                </label>
                <input
                  id="inquiry-venue"
                  type="text"
                  placeholder="e.g. Chateau de Busay, Shangri-La Mactan, or City venue"
                  value={eventDetails.venue}
                  onChange={(e) => {
                    onUpdateEventDetails({ venue: e.target.value });
                    if (errors.venue) {
                      setErrors((prev) => ({ ...prev, venue: undefined }));
                    }
                  }}
                  className="mt-1.5 h-10 w-full rounded-md border border-[#EAE6E8] bg-white px-3 text-sm text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                />
                {errors.venue && (
                  <p className="mt-1 text-xs text-[#B42318]">{errors.venue}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="inquiry-notes"
                  className="block text-xs font-medium text-[#262326]"
                >
                  Optional notes (motif, colors, time window)
                </label>
                <textarea
                  id="inquiry-notes"
                  rows={3}
                  placeholder="Share color motif, ceremony/reception timings, or customization notes..."
                  value={eventDetails.notes}
                  onChange={(e) => onUpdateEventDetails({ notes: e.target.value })}
                  className="mt-1.5 w-full rounded-md border border-[#EAE6E8] bg-white px-3 py-2 text-sm text-[#262326] focus:border-[#D85A8A] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Summary preview / Messenger handoff */}
          {(showPlainPreview || messengerReady) && (
            <div ref={handoffRef} className="mt-5 rounded-lg border border-[#EAE6E8] p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-medium text-[#262326]">
                  {messengerReady
                    ? 'Ready to continue in Messenger'
                    : 'Inquiry text preview'}
                </p>
                <button
                  type="button"
                  onClick={() => setShowPlainPreview((prev) => !prev)}
                  className="text-xs text-[#6C676B] hover:text-[#262326]"
                >
                  {showPlainPreview ? 'Hide text' : 'View text'}
                </button>
              </div>
              {messengerReady && (
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#D85A8A] px-4 text-sm font-medium text-white hover:bg-[#C34676]"
                  >
                    <span>Open Messenger chat (@{SITE_CONFIG.messengerHandle})</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <p className="text-[11px] text-[#6C676B]">
                    If Messenger strips pre-filled text on mobile, tap Copy Summary below and paste directly in chat.
                  </p>
                </div>
              )}
              {(showPlainPreview || messengerReady) && (
                <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded bg-[#FAF8F9] p-3 font-sans text-xs leading-relaxed text-[#262326]">
                  {summaryText}
                </pre>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-[#EAE6E8] bg-white px-5 py-4 sm:px-6">
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-[#EAE6E8] bg-white px-4 text-sm font-medium text-[#262326] transition-colors hover:border-[#262326]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#D85A8A]" aria-hidden="true" />
                  <span>Summary copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Summary</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleContinueMessenger}
              className="inline-flex h-11 flex-[1.3] items-center justify-center gap-2 rounded-md bg-[#D85A8A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#C34676]"
            >
              <span>Continue in Messenger</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-[#6C676B]">
            No account or checkout required · Final quote in chat
          </p>
        </div>
      </aside>
    </div>
  );
}
