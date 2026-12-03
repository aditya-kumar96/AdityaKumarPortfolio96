import { useState } from 'react';
import type { PageId, TransitionType } from '../types/portfolio';
import { PortraitImage } from './PortraitImage';

interface HeaderProps {
  activePage: PageId;
  onNavigate: (page: PageId, transition?: TransitionType) => void;
  isDark: boolean;
  onToggleTheme: (dark: boolean) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Header({ activePage, onNavigate, isDark, onToggleTheme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, 'none');
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-xl border-b border-surface-container-highest/60">
      <div className="h-16 max-w-7xl mx-auto px-gutter flex items-center justify-between gap-space-md">
        {/* Brand & Availability */}
        <div className="flex items-center gap-space-md min-w-fit">
          <a
            href="#overview"
            data-path="overview"
            onClick={(e) => handleLinkClick(e, 'overview')}
            className="flex items-baseline gap-space-xs whitespace-nowrap shrink-0"
          >
            <span className="font-headline-md text-headline-md font-semibold tracking-tight text-on-surface">
              Aditya Kumar
            </span>
          </a>
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low border border-surface-container-highest/60 whitespace-nowrap shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="font-label-sm text-label-sm text-secondary">Open to select roles</span>
          </div>
        </div>

        {/* Desktop Nav Pill Strip */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 p-1 bg-surface-container-lowest/80 border border-surface-container-highest/80 rounded-full"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-path={item.id}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`px-3.5 py-1.5 rounded-full font-label-md text-label-md transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-surface-container-high text-on-surface border border-surface-container-highest'
                    : 'text-on-surface-variant hover:text-on-surface border border-transparent'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Controls & Profile */}
        <div className="flex items-center gap-space-sm min-w-fit shrink-0">
          <div className="flex items-center p-0.5 bg-surface-container-low border border-surface-container-highest/60 rounded-full">
            <button
              type="button"
              aria-label="Light mode"
              aria-pressed={!isDark}
              onClick={() => onToggleTheme(false)}
              className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
                !isDark
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">light_mode</span>
            </button>
            <button
              type="button"
              aria-label="Dark mode"
              aria-pressed={isDark}
              onClick={() => onToggleTheme(true)}
              className={`w-7 h-7 flex items-center justify-center rounded-full transition-colors ${
                isDark
                  ? 'bg-surface-container-high text-on-surface'
                  : 'text-outline hover:text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">dark_mode</span>
            </button>
          </div>

          <a
            href="#contact"
            data-path="contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container border border-surface-container-highest/70 font-label-sm text-label-sm text-on-surface hover:bg-surface-container-high hover:border-outline-variant transition-all whitespace-nowrap shrink-0"
          >
            <span>Resume</span>
            <span className="material-symbols-outlined text-[14px] text-outline">north_east</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('about', 'none')}
            aria-label="View About & Profile"
            className="rounded-full focus-visible:ring-2 focus-visible:ring-primary"
          >
            <PortraitImage
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover border border-surface-container-highest/80 shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
            />
          </button>

          {/* Mobile Nav Toggle */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-surface-container-low border border-surface-container-highest/60 text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-surface-container-highest/60 bg-surface-container-lowest/95 backdrop-blur-xl px-gutter py-space-sm">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  data-path={item.id}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`px-3.5 py-2.5 rounded-lg font-label-md text-label-md transition-colors ${
                    isActive
                      ? 'bg-surface-container-high text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
