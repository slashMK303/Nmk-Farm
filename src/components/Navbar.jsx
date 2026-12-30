import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, buildWhatsAppUrl } from '../data/farmContent';
import { ChevronRightIcon, MenuIcon, WhatsAppIcon } from './Icons';

export function Navbar({ menuOpen, onToggleMenu, onCloseMenu }) {
  const toggleBtnRef = useRef(null);
  const firstDrawerLinkRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 120);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseMenu();
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    firstDrawerLinkRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen, onCloseMenu]);

  const handleLinkClick = () => {
    onCloseMenu();
  };

  const whatsappHref = buildWhatsAppUrl(
    'Halo NMK Farm, saya ingin berkonsultasi mengenai ketersediaan sapi.'
  );

  return (
    <>
      <header className={`site-header ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
        <div className="container header-grid">
          <div className="header-left">
            <button
              ref={toggleBtnRef}
              type="button"
              className="header-menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-navigation-drawer"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              onClick={onToggleMenu}
            >
              <MenuIcon open={menuOpen} />
              <span className="header-menu-label">{menuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>

          <div className="header-center">
            <a href="#beranda" className="brand-center-link" onClick={handleLinkClick}>
              <img
                src="/nmk-logo.png"
                alt="Logo NMK Farm"
                width={52}
                height={33}
                className="logo-mark brand-logo"
              />
              <span className="brand-center-name">NMK Farm</span>
            </a>
          </div>

          <div className="header-right">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="header-wa-link"
              aria-label="Hubungi WhatsApp NMK Farm"
            >
              <span className="header-wa-text-full">Hubungi WhatsApp</span>
              <span className="header-wa-text-short">WhatsApp</span>
              <span className="header-wa-circle" aria-hidden="true">
                <ChevronRightIcon size={12} />
              </span>
            </a>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="site-navigation-drawer"
          className="nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi NMK Farm"
        >
          <div className="container nav-drawer-inner">
            <nav aria-label="Navigasi utama">
              <ul className="drawer-nav-list">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.href}>
                    <a
                      ref={idx === 0 ? firstDrawerLinkRef : undefined}
                      href={item.href}
                      className="drawer-nav-link"
                      onClick={handleLinkClick}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="drawer-footer">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                onClick={handleLinkClick}
              >
                <WhatsAppIcon size={18} />
                <span>Hubungi WhatsApp</span>
              </a>
              <p className="drawer-meta">
                Duren, Kec. Tengaran, Kab. Semarang · WhatsApp 0838-4650-6812
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
