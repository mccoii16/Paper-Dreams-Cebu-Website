import { useEffect, useState } from 'react';
import { Check, Minus, Plus, X } from 'lucide-react';
import type { CatalogItem, InquiryLineItem } from '../types/catalog';
import { CATALOG_MAP, CATEGORIES_MAP } from '../data/catalog';
import { getItemQuantity } from '../utils/inquiry';
import { MediaFrame } from './MediaFrame';

interface ItemDetailModalProps {
  item: CatalogItem | null;
  selectedItems: InquiryLineItem[];
  onClose: () => void;
  onSetQuantity: (itemId: string, quantity: number) => void;
  onToggleItem: (itemId: string) => void;
  onRemoveItem: (itemId: string) => void;
  onOpenInquiry: () => void;
}

export function ItemDetailModal({
  item,
  selectedItems,
  onClose,
  onSetQuantity,
  onToggleItem,
  onRemoveItem,
  onOpenInquiry,
}: ItemDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [draftQty, setDraftQty] = useState(1);

  useEffect(() => {
    if (!item) return;
    setActiveImageIdx(0);
    const existing = getItemQuantity(selectedItems, item.id);
    setDraftQty(existing > 0 ? existing : 1);
  }, [item, selectedItems]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const existingQty = getItemQuantity(selectedItems, item.id);
  const isInInquiry = existingQty > 0;
  const activeImage = item.images[activeImageIdx] ?? item.images[0];
  const categoryName = CATEGORIES_MAP.get(item.category)?.name ?? item.category;

  const compatibleAddons = item.compatibleAddonIds
    .map((id) => CATALOG_MAP.get(id))
    .filter((addon): addon is CatalogItem => Boolean(addon));

  const handleConfirm = () => {
    onSetQuantity(item.id, draftQty);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#262326]/35 p-0 backdrop-blur-[1px] sm:items-center sm:p-6"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="item-detail-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-xl border border-[#EAE6E8] bg-white shadow-lg sm:rounded-xl"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-[#EAE6E8] px-5 py-4 sm:px-7">
          <div className="flex items-center gap-2 text-xs text-[#6C676B]">
            <span>{categoryName}</span>
            <span aria-hidden="true">·</span>
            <span>{item.kind === 'package' ? 'Package' : 'Individual service'}</span>
            <span aria-hidden="true">·</span>
            <span>{item.subcategory}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${item.title} details`}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#6C676B] transition-colors hover:bg-[#F7F4F5] hover:text-[#262326]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          <div className="grid gap-7 md:grid-cols-12">
            {/* Photos column */}
            <div className="md:col-span-6">
              {activeImage && (
                <MediaFrame
                  src={activeImage.src}
                  alt={activeImage.alt}
                  aspectClassName="aspect-[4/3]"
                  className="rounded-lg border border-[#EAE6E8]"
                  showPlaceholderLabel
                  placeholderLabel={activeImage.caption ?? 'Placeholder photo'}
                />
              )}

              {item.images.length > 1 && (
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {item.images.map((image, idx) => (
                    <button
                      key={image.id}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View photo ${idx + 1} for ${item.title}`}
                      className={`overflow-hidden rounded-md border transition-colors ${
                        idx === activeImageIdx
                          ? 'border-[#D85A8A]'
                          : 'border-[#EAE6E8] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <MediaFrame
                        src={image.src}
                        alt={image.alt}
                        aspectClassName="aspect-[4/3]"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info column */}
            <div className="flex flex-col md:col-span-6">
              <h2
                id="item-detail-title"
                className="text-2xl font-light tracking-tight text-[#D85A8A]"
              >
                {item.title}
              </h2>

              <p className="mt-1.5 text-sm font-medium text-[#262326] tabular-nums">
                {item.placeholderPriceLabel}
                <span className="ml-1.5 text-xs font-normal text-[#6C676B]">
                  {item.unitLabel}
                </span>
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#6C676B]">
                {item.fullDescription}
              </p>

              {/* Inclusions */}
              <div className="mt-5 border-t border-[#EAE6E8] pt-4">
                <h3 className="text-xs font-medium uppercase tracking-wider text-[#262326]">
                  Inclusions
                </h3>
                <ul className="mt-2.5 space-y-1.5">
                  {item.inclusions.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2 text-sm text-[#262326]"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#D85A8A]"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quantity controls */}
              <div className="mt-6 border-t border-[#EAE6E8] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="block text-xs text-[#6C676B]">Quantity</span>
                    <div className="mt-1.5 inline-flex items-center rounded-md border border-[#EAE6E8]">
                      <button
                        type="button"
                        onClick={() => setDraftQty((q) => Math.max(1, q - 1))}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="flex h-10 w-10 items-center justify-center text-[#262326] hover:bg-[#F7F4F5]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span
                        className="min-w-10 px-2 text-center text-sm font-medium tabular-nums text-[#262326]"
                        aria-live="polite"
                      >
                        {draftQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setDraftQty((q) => q + 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="flex h-10 w-10 items-center justify-center text-[#262326] hover:bg-[#F7F4F5]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isInInquiry && (
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="h-10 rounded-md border border-[#EAE6E8] px-3.5 text-xs font-medium text-[#6C676B] transition-colors hover:border-[#262326] hover:text-[#262326]"
                      >
                        Remove
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={handleConfirm}
                      className="inline-flex h-10 items-center gap-1.5 rounded-md bg-[#D85A8A] px-5 text-sm font-medium text-white transition-colors hover:bg-[#C34676]"
                    >
                      {isInInquiry ? (
                        existingQty === draftQty ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Selected ({existingQty})</span>
                          </>
                        ) : (
                          <span>Update quantity ({draftQty})</span>
                        )
                      ) : (
                        <span>Add to inquiry</span>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Compatible add-ons */}
          {compatibleAddons.length > 0 && (
            <div className="mt-8 border-t border-[#EAE6E8] pt-6">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-normal text-[#262326]">
                  Compatible add-ons
                </h3>
                <span className="text-xs text-[#6C676B]">
                  Combine items across categories
                </span>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {compatibleAddons.map((addon) => {
                  const addonQty = getItemQuantity(selectedItems, addon.id);
                  const addonSelected = addonQty > 0;
                  return (
                    <div
                      key={addon.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#EAE6E8] p-3"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-normal text-[#262326]">
                          {addon.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6C676B]">
                          {addon.placeholderPriceLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleItem(addon.id)}
                        aria-label={
                          addonSelected
                            ? `Remove compatible add-on ${addon.title}`
                            : `Add compatible add-on ${addon.title}`
                        }
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          addonSelected
                            ? 'border-[#D85A8A] bg-[#D85A8A] text-white'
                            : 'border-[#EAE6E8] bg-white text-[#262326] hover:border-[#D85A8A] hover:text-[#D85A8A]'
                        }`}
                      >
                        {addonSelected ? (
                          <Check className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer action */}
        <div className="flex items-center justify-between border-t border-[#EAE6E8] bg-white px-5 py-3.5 sm:px-7">
          <span className="text-xs text-[#6C676B]">
            Placeholder pricing · Final quote confirmed in chat
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenInquiry();
            }}
            className="text-xs font-medium text-[#D85A8A] hover:underline"
          >
            Review full inquiry →
          </button>
        </div>
      </div>
    </div>
  );
}
