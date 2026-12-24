import { useEffect, useRef } from 'react';
import { NAV_LINKS, buildWhatsAppUrl } from '../data/farmContent';
import { MenuIcon, WhatsAppIcon } from './Icons';

export function Navbar({ menuOpen, onToggleMenu, onCloseMenu }) {
  const toggleBtnRef = useRef(null);
  const firstDrawerLinkRef = useRef(null);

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

  const handleMobileLinkClick = () => {
    onCloseMenu();
  };

  const whatsappHref = buildWhatsAppUrl(
    'Halo NMK Farm, saya ingin berkonsultasi mengenai ketersediaan sapi.'
  );

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#beranda" className="brand-link" onClick={handleMobileLinkClick}>
            <img
              src="/nmk-logo.png"
              alt="Logo NMK Farm"
              width={48}
              height={31}
              className="logo-mark brand-logo"
            />
            <span className="brand-title">NMK Farm – Ternak Sapi</span>
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {NAV_LINKS.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary header-cta"
            >
              <WhatsAppIcon size={17} />
              <span>Hubungi WhatsApp</span>
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              onClick={onToggleMenu}
            >
              <MenuIcon open={menuOpen} />
              <span>{menuOpen ? 'Tutup' : 'Menu'}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi NMK Farm"
        >
          <nav aria-label="Navigasi seluler">
            <ul className="mobile-nav-list">
              {NAV_LINKS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    ref={idx === 0 ? firstDrawerLinkRef : undefined}
                    href={item.href}
                    className="mobile-nav-link"
                    onClick={handleMobileLinkClick}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={handleMobileLinkClick}
          >
            <WhatsAppIcon size={18} />
            <span>Hubungi WhatsApp</span>
          </a>
        </div>
      )}
    </>
  );
}
