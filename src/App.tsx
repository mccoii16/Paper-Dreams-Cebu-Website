import { useCallback, useEffect, useState } from 'react';
import { CATEGORIES_MAP, CATALOG_MAP } from './data/catalog';
import type {
  CatalogItem,
  CategorySlug,
  CustomRequestBrief,
  EventDetails,
  InquiryState,
} from './types/catalog';
import {
  EMPTY_CUSTOM_BRIEF,
  getTotalSelectedCount,
  loadInquiryState,
  removeItemFromInquiry,
  saveInquiryState,
  setItemQuantity,
  toggleItemSelection,
} from './utils/inquiry';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { CategoryPage } from './components/CategoryPage';
import { ItemDetailModal } from './components/ItemDetailModal';
import { InquiryDrawer } from './components/InquiryDrawer';
import { Footer } from './components/Footer';

function parseCategoryFromPath(pathname: string): CategorySlug | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '') as CategorySlug;
  if (CATEGORIES_MAP.has(clean)) {
    return clean;
  }
  return null;
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [inquiryState, setInquiryState] = useState<InquiryState>(() =>
    loadInquiryState()
  );
  const [activeItem, setActiveItem] = useState<CatalogItem | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  useEffect(() => {
    saveInquiryState(inquiryState);
  }, [inquiryState]);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [rawPath, hash] = target.split('#');
    const nextPath = rawPath || '/';

    if (window.location.pathname !== nextPath || window.location.hash !== (hash ? `#${hash}` : '')) {
      window.history.pushState(null, '', target);
    }
    setPathname(nextPath);

    if (hash) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const el = document.getElementById(hash);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleToggleItem = useCallback((itemId: string) => {
    setInquiryState((prev) => ({
      ...prev,
      items: toggleItemSelection(prev.items, itemId),
    }));
  }, []);

  const handleSetQuantity = useCallback((itemId: string, quantity: number) => {
    setInquiryState((prev) => ({
      ...prev,
      items: setItemQuantity(prev.items, itemId, quantity),
    }));
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setInquiryState((prev) => ({
      ...prev,
      items: removeItemFromInquiry(prev.items, itemId),
    }));
  }, []);

  const handleClearAll = useCallback(() => {
    setInquiryState((prev) => ({
      ...prev,
      items: [],
      customBrief: { ...EMPTY_CUSTOM_BRIEF },
    }));
  }, []);

  const handleUpdateEventDetails = useCallback((patch: Partial<EventDetails>) => {
    setInquiryState((prev) => ({
      ...prev,
      eventDetails: { ...prev.eventDetails, ...patch },
    }));
  }, []);

  const handleSaveCustomBrief = useCallback((brief: CustomRequestBrief) => {
    setInquiryState((prev) => ({
      ...prev,
      customBrief: brief,
    }));
  }, []);

  const handleClearCustomBrief = useCallback(() => {
    setInquiryState((prev) => ({
      ...prev,
      customBrief: { ...EMPTY_CUSTOM_BRIEF },
    }));
  }, []);

  const handleSelectFeaturedService = useCallback(
    (category: CategorySlug, itemId: string) => {
      navigate(`/${category}`);
      const item = CATALOG_MAP.get(itemId);
      if (item) {
        setActiveItem(item);
      }
    },
    [navigate]
  );

  const activeCategory = parseCategoryFromPath(pathname);
  const totalSelectedCount = getTotalSelectedCount(inquiryState.items);

  useEffect(() => {
    if (activeCategory) {
      const cat = CATEGORIES_MAP.get(activeCategory);
      if (cat) {
        document.title = `${cat.name} — Paper Dreams Cebu`;
      }
    } else {
      document.title = 'Paper Dreams Cebu — Event Experiences, Print & Thoughtful Details';
    }
  }, [activeCategory]);

  const showCategoryStickyBar =
    Boolean(activeCategory) &&
    (totalSelectedCount > 0 || inquiryState.customBrief.enabled);

  return (
    <div
      className={`flex min-h-screen flex-col bg-white text-[#262326] ${
        showCategoryStickyBar ? 'pb-16' : ''
      }`}
    >
      <Header
        currentPath={pathname}
        totalSelectedCount={totalSelectedCount}
        onNavigate={navigate}
        onOpenInquiry={() => setIsInquiryOpen(true)}
        onSelectFeaturedService={handleSelectFeaturedService}
      />

      <div className="flex-1">
        {activeCategory ? (
          <CategoryPage
            categorySlug={activeCategory}
            selectedItems={inquiryState.items}
            customBrief={inquiryState.customBrief}
            onNavigate={navigate}
            onOpenItem={setActiveItem}
            onToggleItem={handleToggleItem}
            onSetQuantity={handleSetQuantity}
            onSaveCustomBrief={handleSaveCustomBrief}
            onOpenInquiry={() => setIsInquiryOpen(true)}
          />
        ) : (
          <HomePage
            selectedItems={inquiryState.items}
            onNavigate={navigate}
            onOpenItem={setActiveItem}
            onToggleItem={handleToggleItem}
            onOpenInquiry={() => setIsInquiryOpen(true)}
          />
        )}
      </div>

      <Footer
        onNavigate={navigate}
        onOpenInquiry={() => setIsInquiryOpen(true)}
      />

      <ItemDetailModal
        item={activeItem}
        selectedItems={inquiryState.items}
        onClose={() => setActiveItem(null)}
        onSetQuantity={handleSetQuantity}
        onToggleItem={handleToggleItem}
        onRemoveItem={handleRemoveItem}
        onOpenInquiry={() => setIsInquiryOpen(true)}
      />

      <InquiryDrawer
        isOpen={isInquiryOpen}
        inquiryState={inquiryState}
        onClose={() => setIsInquiryOpen(false)}
        onSetQuantity={handleSetQuantity}
        onRemoveItem={handleRemoveItem}
        onClearAll={handleClearAll}
        onUpdateEventDetails={handleUpdateEventDetails}
        onClearCustomBrief={handleClearCustomBrief}
        onNavigate={navigate}
      />
    </div>
  );
}
