import React, { useEffect, useState } from 'react';
import { DROP_META } from '../data/veloce';

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_ITEMS = [
  { id: 'hero', href: '#hero', label: 'Showcase' },
  { id: 'configurator', href: '#configurator', label: 'Configure' },
  { id: 'materials', href: '#materials', label: 'Materials' },
  { id: 'size-guide', href: '#size-guide', label: 'Size Guide' },
  { id: 'drop-alert', href: '#drop-alert', label: 'Alerts' },
];

export const Header: React.FC<HeaderProps> = ({ bagCount, onOpenBag }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
    >
      <div className="container">
        <div className="navbar-capsule">
          <a
            href="#hero"
            className="brand-link"
            aria-label="Vyonex Veloce 01 Home"
          >
            <span className="brand-mark" aria-hidden="true">
              VX
            </span>
            <span className="brand-wordmark">{DROP_META.brand}</span>
            <span className="brand-live-dot" aria-hidden="true" />
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            <div className="nav-pill-track">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="bag-button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag, ${bagCount} ${bagCount === 1 ? 'item' : 'items'}`}
            >
              <span>Bag</span>
              <span className="bag-count" aria-hidden="true">
                {bagCount}
              </span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileMenuOpen
                  ? 'Close navigation menu'
                  : 'Open navigation menu'
              }
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                {mobileMenuOpen ? (
                  <path
                    d="M3 3L13 13M13 3L3 13"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M2 4H14M2 8H14M2 12H14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            className="mobile-menu"
            aria-label="Mobile navigation"
          >
            <ul className="mobile-menu__list">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`mobile-menu__link ${
                        isActive ? 'mobile-menu__link--active' : ''
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <span>{item.label}</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
};
