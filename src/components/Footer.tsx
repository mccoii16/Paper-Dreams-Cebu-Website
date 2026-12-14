import { CATEGORIES } from '../data/catalog';
import { SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: () => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  return (
    <footer className="border-t border-[#EAE6E8] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-[#262326] sm:justify-start">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-medium text-[#D85A8A] hover:underline"
            >
              paper dreams cebu
            </a>
            <span className="text-[#6C676B]" aria-hidden="true">
              /
            </span>
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#262326] transition-colors hover:text-[#D85A8A]"
            >
              Facebook
            </a>
            <span className="text-[#6C676B]" aria-hidden="true">
              /
            </span>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="text-[#262326] transition-colors hover:text-[#D85A8A]"
            >
              Contact &amp; Inquiry
            </button>
          </div>

          <nav
            aria-label="Footer occasions"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[#6C676B]"
          >
            {CATEGORIES.map((category) => (
              <a
                key={category.slug}
                href={`/${category.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/${category.slug}`);
                }}
                className="whitespace-nowrap transition-colors hover:text-[#D85A8A]"
              >
                {category.navLabel}
              </a>
            ))}
          </nav>
        </div>

        <p className="mt-6 border-t border-[#EAE6E8] pt-5 text-center text-[11px] leading-relaxed text-[#6C676B] sm:text-left">
          {SITE_CONFIG.placeholderNotice}
        </p>
      </div>
    </footer>
  );
}
