import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { CATEGORIES, CATALOG_ITEMS } from '../data/catalog';
import type { CategorySlug } from '../types/catalog';

interface HeaderProps {
  currentPath: string;
  totalSelectedCount: number;
  onNavigate: (path: string) => void;
  onOpenInquiry: () => void;
  onSelectFeaturedService: (category: CategorySlug, itemId: string) => void;
}

type ActiveMegaMenu = 'celebrations' | 'services' | null;

const SERVICE_GROUPS: Array<{
  heading: string;
  category: CategorySlug;
  items: Array<{ id: string; label: string }>;
}> = [
  {
    heading: 'Experiences & Photo',
    category: 'weddings',
    items: [
      { id: 'wed-photobooth', label: 'Photo booth' },
      { id: 'wed-onsite-studio', label: 'Onsite studio' },
      { id: 'wed-interactive-guestbook', label: 'Interactive guestbook' },
      { id: 'wed-onsite-printing-souvenirs', label: 'Onsite printing souvenirs' },
      { id: 'wed-charm-bar', label: 'Charm bar' },
    ],
  },
  {
    heading: 'Rentals & Signages',
    category: 'rentals',
    items: [
      { id: 'wed-selfie-mirror', label: 'Selfie mirrors' },
      { id: 'wed-seating-chart', label: 'Seating charts' },
      { id: 'wed-led-monogram', label: 'LED monograms' },
      { id: 'wed-banners', label: 'Banners' },
      { id: 'wed-intimate-styling', label: 'Intimate styling / decor' },
    ],
  },
  {
    heading: 'Print & Stationery',
    category: 'weddings',
    items: [
      { id: 'wed-printed-invitations', label: 'Printed invitations' },
      { id: 'wed-e-invitations', label: 'E-invitation layouts' },
      { id: 'wed-vow-booklets', label: 'Vow booklets' },
      { id: 'wed-money-envelopes', label: 'Money envelopes' },
      { id: 'wed-wedding-essentials', label: 'Wedding essentials' },
    ],
  },
  {
    heading: 'Favors & Hospitality',
    category: 'weddings',
    items: [
      { id: 'wed-entourage-giveaways', label: 'Entourage / sponsor giveaways' },
      { id: 'wed-memorial-brooches', label: 'Memorial brooches / pins' },
      { id: 'wed-wands', label: 'Ceremony wands' },
      { id: 'wed-pica-pica', label: 'Pica-pica grazing' },
      { id: 'wed-crew-meals', label: 'Crew meals' },
    ],
  },
];

export function Header({
  currentPath,
  totalSelectedCount,
  onNavigate,
  onOpenInquiry,
  onSelectFeaturedService,
}: HeaderProps) {
  const [activeMenu, setActiveMenu] = useState<ActiveMegaMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<ActiveMegaMenu>('celebrations');
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const hoverOpenTimestampRef = useRef<{ menu: ActiveMegaMenu; time: number }>({
    menu: null,
    time: 0,
  });

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    }
    function handleClickOutside(event: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const clearHoverTimeout = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const scheduleCloseMenu = () => {
    clearHoverTimeout();
    closeTimeoutRef.current = window.setTimeout(() => {
      setActiveMenu(null);
    }, 140);
  };

  const openMenuOnHover = (menu: Exclude<ActiveMegaMenu, null>) => {
    clearHoverTimeout();
    setActiveMenu((prev) => {
      if (prev !== menu) {
        hoverOpenTimestampRef.current = { menu, time: Date.now() };
      }
      return menu;
    });
  };

  const toggleMenuOnClick = (menu: Exclude<ActiveMegaMenu, null>) => {
    clearHoverTimeout();
    const justOpenedByHover =
      hoverOpenTimestampRef.current.menu === menu &&
      Date.now() - hoverOpenTimestampRef.current.time < 450;
    if (justOpenedByHover) {
      hoverOpenTimestampRef.current = { menu: null, time: 0 };
      setActiveMenu(menu);
      return;
    }
    setActiveMenu((prev) => (prev === menu ? null : menu));
  };

  const navigateAndClose = (path: string) => {
    setActiveMenu(null);
    setMobileOpen(false);
    onNavigate(path);
  };

  const handleOurWorkClick = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (currentPath !== '/') {
      onNavigate('/#our-work');
    } else {
      const el = document.getElementById('our-work');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetInTouchClick = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    if (totalSelectedCount > 0) {
      onOpenInquiry();
      return;
    }
    if (currentPath !== '/') {
      onNavigate('/#contact');
    } else {
      const el = document.getElementById('contact');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b border-[#EAE6E8] bg-white/95 backdrop-blur-sm"
      onMouseLeave={scheduleCloseMenu}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigateAndClose('/');
          }}
          className="group flex shrink-0 flex-col items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A]"
          aria-label="Paper Dreams Cebu Home"
        >
          <span className="flex items-center gap-1 font-serif text-[23px] font-normal tracking-tight text-[#D85A8A] leading-none">
            <span>paper dreams</span>
            <span className="text-[11px] leading-none" aria-hidden="true">
              ✦
            </span>
          </span>
          <span className="mt-0.5 text-[8px] font-medium tracking-[0.42em] text-[#D85A8A]/85 leading-none">
            CEBU
          </span>
        </a>

        {/* Zone 2: Desktop navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <div
            className="relative"
            onMouseEnter={() => openMenuOnHover('celebrations')}
          >
            <button
              type="button"
              aria-expanded={activeMenu === 'celebrations'}
              aria-controls="mega-menu-celebrations"
              onClick={() => toggleMenuOnClick('celebrations')}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-2 text-sm font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A] ${
                activeMenu === 'celebrations'
                  ? 'text-[#D85A8A]'
                  : 'text-[#262326] hover:text-[#D85A8A]'
              }`}
            >
              <span>Celebrations</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  activeMenu === 'celebrations' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <div
            className="relative"
            onMouseEnter={() => openMenuOnHover('services')}
          >
            <button
              type="button"
              aria-expanded={activeMenu === 'services'}
              aria-controls="mega-menu-services"
              onClick={() => toggleMenuOnClick('services')}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-2 text-sm font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A] ${
                activeMenu === 'services'
                  ? 'text-[#D85A8A]'
                  : 'text-[#262326] hover:text-[#D85A8A]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                  activeMenu === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>

          <a
            href="/#our-work"
            onClick={(e) => {
              e.preventDefault();
              handleOurWorkClick();
            }}
            className="whitespace-nowrap shrink-0 py-2 text-sm font-normal text-[#262326] transition-colors hover:text-[#D85A8A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A]"
          >
            Our work
          </a>

          <button
            type="button"
            onClick={() => {
              setActiveMenu(null);
              onOpenInquiry();
            }}
            className="whitespace-nowrap shrink-0 py-2 text-sm font-normal text-[#262326] transition-colors hover:text-[#D85A8A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A]"
          >
            Inquiry{' '}
            <span className="tabular-nums text-[#D85A8A]">
              ({totalSelectedCount})
            </span>
          </button>
        </nav>

        {/* Zone 3: Single primary CTA + Mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleGetInTouchClick}
            className="hidden whitespace-nowrap shrink-0 rounded-md bg-[#D85A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#C34676] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D85A8A] md:inline-flex"
          >
            Get in touch
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMenu(null);
              onOpenInquiry();
            }}
            aria-label={`Review inquiry (${totalSelectedCount} items)`}
            className="inline-flex h-10 items-center px-2 text-xs font-medium text-[#262326] tabular-nums md:hidden"
          >
            Inquiry ({totalSelectedCount})
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#262326] hover:bg-[#F7F4F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D85A8A] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu: Celebrations */}
      {activeMenu === 'celebrations' && (
        <div
          id="mega-menu-celebrations"
          role="region"
          aria-label="Celebrations menu"
          onMouseEnter={clearHoverTimeout}
          className="hidden border-t border-[#EAE6E8] bg-white shadow-sm md:block"
        >
          <div className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6 py-7 lg:px-8">
            {CATEGORIES.map((category) => {
              const isCurrent = currentPath === `/${category.slug}`;
              return (
                <a
                  key={category.slug}
                  href={`/${category.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateAndClose(`/${category.slug}`);
                  }}
                  className={`group flex flex-col justify-between border-b border-transparent pb-3 transition-colors hover:border-[#D85A8A]/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D85A8A] ${
                    isCurrent ? 'border-[#D85A8A]' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-medium ${
                          isCurrent
                            ? 'text-[#D85A8A]'
                            : 'text-[#262326] group-hover:text-[#D85A8A]'
                        }`}
                      >
                        {category.name}
                      </span>
                      <span
                        className="text-xs text-[#D85A8A] opacity-0 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6C676B]">
                      {category.subtitle}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* Desktop Mega Menu: Services */}
      {activeMenu === 'services' && (
        <div
          id="mega-menu-services"
          role="region"
          aria-label="Services menu"
          onMouseEnter={clearHoverTimeout}
          className="hidden border-t border-[#EAE6E8] bg-white shadow-sm md:block"
        >
          <div className="mx-auto max-w-6xl px-6 py-7 lg:px-8">
            <div className="grid grid-cols-4 gap-8">
              {SERVICE_GROUPS.map((group) => (
                <div key={group.heading}>
                  <h3 className="text-xs font-medium tracking-wide text-[#D85A8A]">
                    {group.heading}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {group.items.map((entry) => {
                      const found = CATALOG_ITEMS.find((i) => i.id === entry.id);
                      const targetCat = found?.category ?? group.category;
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMenu(null);
                              onSelectFeaturedService(targetCat, entry.id);
                            }}
                            className="text-left text-sm font-normal text-[#262326] transition-colors hover:text-[#D85A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D85A8A]"
                          >
                            {entry.label}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-[#EAE6E8] pt-4 text-xs text-[#6C676B]">
              <span>
                Combine packages and individual services from any celebration page into one inquiry.
              </span>
              <a
                href="/weddings"
                onClick={(e) => {
                  e.preventDefault();
                  navigateAndClose('/weddings');
                }}
                className="font-medium text-[#D85A8A] hover:underline whitespace-nowrap"
              >
                Browse full wedding collection →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="max-h-[82vh] overflow-y-auto border-t border-[#EAE6E8] bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="space-y-3">
            <div className="border-b border-[#EAE6E8] pb-3">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'celebrations'}
                onClick={() =>
                  setMobileExpanded((prev) =>
                    prev === 'celebrations' ? null : 'celebrations'
                  )
                }
                className="flex min-h-11 w-full items-center justify-between text-left text-base font-normal text-[#262326]"
              >
                <span>Celebrations</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'celebrations' ? 'rotate-180 text-[#D85A8A]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'celebrations' && (
                <ul className="mt-2 space-y-1 pl-3">
                  {CATEGORIES.map((category) => (
                    <li key={category.slug}>
                      <a
                        href={`/${category.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateAndClose(`/${category.slug}`);
                        }}
                        className={`flex min-h-11 items-center text-sm ${
                          currentPath === `/${category.slug}`
                            ? 'font-medium text-[#D85A8A]'
                            : 'text-[#6C676B]'
                        }`}
                      >
                        {category.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-b border-[#EAE6E8] pb-3">
              <button
                type="button"
                aria-expanded={mobileExpanded === 'services'}
                onClick={() =>
                  setMobileExpanded((prev) =>
                    prev === 'services' ? null : 'services'
                  )
                }
                className="flex min-h-11 w-full items-center justify-between text-left text-base font-normal text-[#262326]"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileExpanded === 'services' ? 'rotate-180 text-[#D85A8A]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileExpanded === 'services' && (
                <div className="mt-2 space-y-4 pl-3">
                  {SERVICE_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <p className="text-xs font-medium text-[#D85A8A]">
                        {group.heading}
                      </p>
                      <ul className="mt-1 space-y-1">
                        {group.items.map((entry) => (
                          <li key={entry.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setMobileOpen(false);
                                onSelectFeaturedService(group.category, entry.id);
                              }}
                              className="flex min-h-10 w-full items-center text-left text-sm text-[#6C676B]"
                            >
                              {entry.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <a
              href="/#our-work"
              onClick={(e) => {
                e.preventDefault();
                handleOurWorkClick();
              }}
              className="flex min-h-11 items-center border-b border-[#EAE6E8] text-base font-normal text-[#262326]"
            >
              Our work
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenInquiry();
              }}
              className="flex min-h-11 w-full items-center justify-between border-b border-[#EAE6E8] text-base font-normal text-[#262326]"
            >
              <span>Review inquiry</span>
              <span className="tabular-nums text-[#D85A8A]">
                {totalSelectedCount} selected
              </span>
            </button>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleGetInTouchClick}
                className="flex min-h-11 w-full items-center justify-center rounded-md bg-[#D85A8A] px-4 py-2.5 text-sm font-medium text-white"
              >
                Get in touch
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
