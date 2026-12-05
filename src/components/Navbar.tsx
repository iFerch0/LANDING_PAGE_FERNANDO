'use client';

import React, { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';
import { whatsappUrl } from '@/data/contact';
import { isOpenNow } from '@/data/schedule';
import { SERVICE_LINKS } from '@/data/siteNav';
import {
  WhatsAppIcon,
  HomeIcon,
  CpuIcon,
  WrenchIcon,
  GamepadIcon,
  CodeIcon,
  StarOutlineIcon,
  UserIcon,
  ContactIcon,
  ShieldCheckIcon,
  ChevronDown,
} from './Icons';

type IconComponent = React.FC<{ size?: number | string }>;

interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  icon: IconComponent;
}

const SERVICE_ICONS: Record<string, IconComponent> = {
  servicios: WrenchIcon,
  ensambles: CpuIcon,
  empresas: ShieldCheckIcon,
  consolas: GamepadIcon,
  'desarrollo-web': CodeIcon,
};

const serviceSubItems: NavLinkItem[] = SERVICE_LINKS.map((link) => ({
  ...link,
  icon: SERVICE_ICONS[link.id] ?? WrenchIcon,
}));

const SERVICE_SECTION_IDS = new Set(serviceSubItems.map((item) => item.id));

/** Sub-items that are their own route rather than a section of the home page. */
const ROUTE_SUB_ITEMS = serviceSubItems.filter((item) => item.href.startsWith('/'));

const secondaryNavItems: NavLinkItem[] = [
  { id: 'testimonios', label: 'Testimonios', href: '#testimonios', icon: StarOutlineIcon },
  { id: 'sobre-mi', label: 'Sobre mí', href: '/sobre-mi', icon: UserIcon },
  { id: 'contacto', label: 'Contacto', href: '/contacto', icon: ContactIcon },
];

const ALL_SCROLL_IDS = [
  'inicio',
  ...serviceSubItems.filter((item) => item.href.startsWith('#')).map((item) => item.id),
  ...secondaryNavItems.filter((item) => item.href.startsWith('#')).map((item) => item.id),
];

/** Every menu entry that is its own page, for the active state off the home page. */
const ROUTE_ITEMS = [
  ...ROUTE_SUB_ITEMS,
  ...secondaryNavItems.filter((item) => item.href.startsWith('/')),
];

/** Grace period before the hover dropdown closes, so a stray mouse path does not lose it. */
const DROPDOWN_CLOSE_DELAY_MS = 250;

const subscribeToMinuteTick = (onChange: () => void) => {
  const intervalId = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(intervalId);
};

const Navbar = () => {
  const pathname = usePathname();
  const isHome = pathname === null || pathname === '/';
  const currentRouteId = ROUTE_ITEMS.find((item) => pathname?.startsWith(item.href))?.id ?? null;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // A page outside the menu (a guide, a 404) highlights nothing instead of "Inicio".
  const [activeSection, setActiveSection] = useState(currentRouteId ?? (isHome ? 'inicio' : ''));
  // null on the server and during hydration (the page is prerendered at build
  // time), then the live America/Bogota status, refreshed every minute.
  const openNow = useSyncExternalStore(subscribeToMinuteTick, isOpenNow, () => null);

  const headerRef = useRef<HTMLElement>(null);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const dropdownTriggerRef = useRef<HTMLButtonElement>(null);
  const navDrawerRef = useRef<HTMLUListElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | undefined>(undefined);
  // True while the dropdown is open because of hover and has not been clicked yet.
  const openedByHoverRef = useRef(false);

  const cancelScheduledClose = () => window.clearTimeout(closeTimerRef.current);

  const handleDropdownMouseEnter = () => {
    cancelScheduledClose();
    if (!isServicesOpen) {
      openedByHoverRef.current = true;
      setIsServicesOpen(true);
    }
  };

  const handleDropdownMouseLeave = () => {
    cancelScheduledClose();
    closeTimerRef.current = window.setTimeout(() => {
      openedByHoverRef.current = false;
      setIsServicesOpen(false);
    }, DROPDOWN_CLOSE_DELAY_MS);
  };

  const handleDropdownClick = () => {
    cancelScheduledClose();
    // The first click on a hover-opened menu (or a tap, which also fires
    // mouseenter) keeps it open instead of closing it right away.
    if (openedByHoverRef.current) {
      openedByHoverRef.current = false;
      setIsServicesOpen(true);
      return;
    }
    setIsServicesOpen((prev) => !prev);
  };

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  const resolveHref = useCallback(
    (href: string) => (href.startsWith('#') && !isHome ? `/${href}` : href),
    [isHome]
  );

  // Scroll compact state & ScrollSpy on home page.
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      if (!isHome) {
        return;
      }

      const scrollPosition = window.scrollY + 140;

      // The active section is the lowest one already scrolled past. Compare
      // positions instead of trusting the list order: the menu order (Reparación
      // before Armado) is not the page order (Ensambles comes first).
      let current: string | null = null;
      let currentTop = -Infinity;
      for (const id of ALL_SCROLL_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPosition && el.offsetTop > currentTop) {
          current = id;
          currentTop = el.offsetTop;
        }
      }
      if (current) {
        setActiveSection(current);
        return;
      }
      if (window.scrollY < 100) {
        setActiveSection('inicio');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // First read on the next frame, after hydration has written the DOM, so the
    // offsetTop reads do not force a synchronous layout during load.
    const firstFrame = window.requestAnimationFrame(handleScroll);
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHome]);

  // Close menus on Escape and restore focus to the trigger.
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isServicesOpen) {
          setIsServicesOpen(false);
          dropdownTriggerRef.current?.focus();
        }
        if (isMenuOpen) {
          setIsMenuOpen(false);
          toggleButtonRef.current?.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, isServicesOpen]);

  // Close dropdown or mobile menu on outside click.
  useEffect(() => {
    if (!isMenuOpen && !isServicesOpen) {
      return;
    }
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (isServicesOpen && dropdownRef.current && !dropdownRef.current.contains(target)) {
        setIsServicesOpen(false);
      }
      if (isMenuOpen && headerRef.current && !headerRef.current.contains(target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMenuOpen, isServicesOpen]);

  // Body scroll lock & focus trap when mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';

    if (!isMenuOpen) {
      return () => {
        document.body.style.overflow = '';
      };
    }

    const handleTrapTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !navDrawerRef.current) {
        return;
      }
      const focusables = Array.from(
        navDrawerRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      );
      if (toggleButtonRef.current) {
        focusables.push(toggleButtonRef.current);
      }
      if (focusables.length === 0) {
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleTrapTab);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleTrapTab);
    };
  }, [isMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
      if (href.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(id);
        }
      }
      setIsServicesOpen(false);
      setIsMenuOpen(false);
    },
    []
  );

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const main = document.querySelector('main');
    if (main) {
      e.preventDefault();
      if (!main.hasAttribute('tabindex')) {
        main.setAttribute('tabindex', '-1');
      }
      main.focus({ preventScroll: false });
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDropdownKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsServicesOpen(true);
      const firstItem = dropdownRef.current?.querySelector<HTMLAnchorElement>(
        `.${styles.dropdownLink}`
      );
      firstItem?.focus();
    }
  };

  const isServicesActive =
    SERVICE_SECTION_IDS.has(activeSection) ||
    (currentRouteId !== null && SERVICE_SECTION_IDS.has(currentRouteId));

  const statusIndicator =
    openNow === null ? null : (
      <>
        <span
          className={`${styles.statusDot} ${
            openNow ? styles.statusDotOpen : styles.statusDotClosed
          }`}
          aria-hidden="true"
        />
        <span className={styles.srOnly}>{openNow ? 'Abierto ahora' : 'Fuera de horario'}</span>
      </>
    );

  return (
    <header
      ref={headerRef}
      className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}
      role="banner"
    >
      <a href="#contenido" className={styles.skipLink} onClick={handleSkipToContent}>
        Saltar al contenido
      </a>

      <nav className={styles.container} aria-label="Principal">
        {/* Brand */}
        <Link href="/" className={styles.brand} aria-label="Ir al inicio">
          <Image
            src="/logo-96.webp"
            alt="Fernando"
            width={36}
            height={36}
            className={styles.logo}
            priority
            unoptimized
          />
          <div className={styles.brandText}>
            <span className={styles.brandName}>Fernando Rhenals</span>
            <span className={styles.brandTitle}>Ingeniero de Sistemas</span>
          </div>
        </Link>

        {/* Navigation Links (Desktop + Mobile Drawer) */}
        <ul
          ref={navDrawerRef}
          className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
          role="menubar"
          id="main-nav"
        >
          {/* Inicio */}
          <li className={styles.navItem} role="none">
            <Link
              href={resolveHref('#inicio')}
              className={`${styles.navLink} ${activeSection === 'inicio' ? styles.navLinkActive : ''}`}
              aria-current={activeSection === 'inicio' ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, resolveHref('#inicio'), 'inicio')}
              role="menuitem"
            >
              <span className={styles.navIcon}>
                <HomeIcon size={16} />
              </span>
              <span>Inicio</span>
            </Link>
          </li>

          {/* Servicios Dropdown */}
          <li
            ref={dropdownRef}
            className={`${styles.navItem} ${styles.dropdownWrapper}`}
            role="none"
            onMouseEnter={handleDropdownMouseEnter}
            onMouseLeave={handleDropdownMouseLeave}
          >
            <button
              ref={dropdownTriggerRef}
              type="button"
              className={`${styles.navLink} ${styles.dropdownTrigger} ${
                isServicesActive ? styles.navLinkActive : ''
              }`}
              aria-expanded={isServicesOpen}
              aria-haspopup="menu"
              onClick={handleDropdownClick}
              onKeyDown={handleDropdownKeyDown}
              role="menuitem"
            >
              <span className={styles.navIcon}>
                <WrenchIcon size={16} />
              </span>
              <span>Servicios</span>
              <ChevronDown
                size={14}
                className={`${styles.dropdownChevron} ${
                  isServicesOpen ? styles.dropdownChevronOpen : ''
                }`}
              />
            </button>

            <ul
              className={`${styles.dropdownMenu} ${isServicesOpen ? styles.dropdownMenuOpen : ''}`}
              role="menu"
              aria-label="Submenú de servicios"
            >
              {serviceSubItems.map((sub) => {
                const href = resolveHref(sub.href);
                const isSubActive = activeSection === sub.id || sub.id === currentRouteId;

                return (
                  <li key={sub.id} role="none">
                    <Link
                      href={href}
                      className={`${styles.dropdownLink} ${
                        isSubActive ? styles.dropdownLinkActive : ''
                      }`}
                      aria-current={isSubActive ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, href, sub.id)}
                      role="menuitem"
                    >
                      <span className={styles.navIcon}>
                        <sub.icon size={16} />
                      </span>
                      <span>{sub.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </li>

          {/* Secondary top-level links */}
          {secondaryNavItems.map((item) => {
            const href = resolveHref(item.href);
            const isActive = activeSection === item.id;

            return (
              <li key={item.id} className={styles.navItem} role="none">
                <Link
                  href={href}
                  className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, href, item.id)}
                  role="menuitem"
                >
                  <span className={styles.navIcon}>
                    <item.icon size={16} />
                  </span>
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}

          {/* Mobile Drawer Footer CTA */}
          <li className={styles.mobileDrawerFooter} role="none">
            <Link
              href={whatsappUrl('Hola, necesito ayuda con mi computador')}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileDrawerCta}
              onClick={() => setIsMenuOpen(false)}
            >
              <WhatsAppIcon size={16} />
              <span>WhatsApp</span>
              {statusIndicator}
            </Link>
          </li>
        </ul>

        {/* Primary CTA + Mobile Toggle */}
        <div className={styles.actions}>
          <Link
            href={whatsappUrl('Hola, necesito ayuda con mi computador')}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.ctaButton}
            aria-label="Contactar por WhatsApp"
          >
            <span className={styles.ctaIcon}>
              <WhatsAppIcon size={16} />
            </span>
            <span className={styles.ctaText}>WhatsApp</span>
            {statusIndicator}
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            className={`${styles.toggle} ${isMenuOpen ? styles.toggleActive : ''}`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="main-nav"
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            <span className={styles.toggleBar} aria-hidden="true" />
            <span className={styles.toggleBar} aria-hidden="true" />
            <span className={styles.toggleBar} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`${styles.overlay} ${isMenuOpen ? styles.overlayVisible : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
    </header>
  );
};

export default Navbar;
