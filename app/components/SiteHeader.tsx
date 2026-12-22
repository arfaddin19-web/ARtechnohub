'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PRODUCT_LIST } from '../products/data';

const LINKS = [
  { href: '/hardware', label: 'Hardware' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

/* Read from the shared catalogue so the dropdown can never fall behind
   /products again — it previously listed two of the five. */
const PRODUCT_LINKS: { href: string; label: string }[] = PRODUCT_LIST.map((p) => ({
  href: `/products/${p.slug}/`,
  label: p.short,
}));

/* One header for every route. The brand lockup carries the company name and
   what it does, and Products opens the MPOS suite that sits underneath it.

   The desktop <nav> is display:none below 900px, so the header needs its own
   way out on a phone -- without this a mobile visitor could only reach the
   homepage and then scroll to the footer. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stuck, setStuck] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  /* Two cheap scroll signals for the header: how far down the document we
     are (the hairline bar under the nav) and whether we have left the top
     (a shadow, so the bar reads as floating over the page). Both are read in
     one rAF-throttled handler so a scroll never schedules more than one pass. */
  useEffect(() => {
    let ticking = false;
    const read = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      setStuck(window.scrollY > 8);
      setProgress(ratio);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Written straight to the style attribute rather than through state, so the
  // bar tracks the finger without waiting on a React render.
  useEffect(() => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
  }, [progress]);

  // The panel covers the page, so the page behind it must not scroll.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!productsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProductsOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (productsRef.current && !productsRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [productsOpen]);

  const closeAll = () => {
    setOpen(false);
    setProductsOpen(false);
  };

  return (
    <header className="nav" data-stuck={stuck || undefined}>
      <div className="nav-progress" ref={barRef} aria-hidden="true" />
      <div className="nav-inner">
        <Link className="brand" href="/" onClick={closeAll}>
          <Image
            className="brand-logo"
            src="/logo-mpos.png"
            alt="MPOS Software"
            width={256}
            height={228}
            loading="eager"
          />
          <span className="brand-text">
            MPOS Software
            <small>Software &amp; Hardware</small>
          </span>
        </Link>
        <nav>
          <Link href="/">Home</Link>
          <div
            className="nav-drop"
            ref={productsRef}
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              className="nav-drop-toggle"
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => setProductsOpen(true)}
            >
              Products
            </button>
            <div className="nav-drop-menu" data-open={productsOpen || undefined}>
              <Link className="nav-drop-feature" href="/mpos" onClick={closeAll}>
                <span className="nav-drop-tag">MPOS SOFTWARE</span>
                <b>MPOS Software Suite</b>
                <small>Restaurant, hotel, spa, banquet and payroll management.</small>
              </Link>
              <div className="nav-drop-list">
                {PRODUCT_LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={closeAll}
                  >
                    {l.label}
                  </Link>
                ))}
                <Link className="nav-drop-all" href="/products" onClick={closeAll}>
                  All products →
                </Link>
              </div>
              <Link className="nav-drop-hardware" href="/hardware" onClick={closeAll}>
                <b>Business Hardware</b>
                <small>PCs, thermal printers, rolls and POS peripherals →</small>
              </Link>
            </div>
          </div>
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link className="gold-btn" href="/contact">
          Request a Demo <span>→</span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          ref={toggleRef}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav-toggle-bars" data-open={open || undefined} />
        </button>
      </div>

      <div
        className="nav-panel"
        id="mobile-menu"
        ref={panelRef}
        data-open={open || undefined}
        hidden={!open}
      >
        <nav>
          <Link href="/" onClick={closeAll}>
            Home
          </Link>
          <p className="nav-panel-label">Products</p>
          <Link className="nav-panel-sub" href="/mpos" onClick={closeAll}>
            MPOS Software Suite
          </Link>
          {PRODUCT_LINKS.map((l) => (
            <Link
              className="nav-panel-sub"
              key={l.href}
              href={l.href}
              onClick={closeAll}
            >
              {l.label}
            </Link>
          ))}
          <Link className="nav-panel-sub" href="/hardware" onClick={closeAll}>
            Business Hardware
          </Link>
          <Link className="nav-panel-sub" href="/products" onClick={closeAll}>
            All products
          </Link>
          <span className="nav-panel-divider" />
          {LINKS.filter((l) => l.href !== '/hardware').map((l) => (
            <Link key={l.href} href={l.href} onClick={closeAll}>
              {l.label}
            </Link>
          ))}
          <Link className="gold-btn" href="/contact" onClick={closeAll}>
            Request a Demo <span>→</span>
          </Link>
        </nav>
        <p className="nav-panel-foot">
          Indramarga-10, Pokhara 33700
          <br />
          <a href="tel:+9779869093168">+977 9869093168</a>
        </p>
      </div>
    </header>
  );
}
