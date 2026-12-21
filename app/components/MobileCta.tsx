'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const PHONE = '+9779869093168';
const WHATSAPP = 'https://wa.me/9779869093168?text=Hi%20MPOS%2C%20I%27d%20like%20a%20demo%20of%20your%20software.';

/* A phone-first business gets most of its enquiries from a phone, so the two
   actions that matter stay one thumb-reach away on every page. It stays out
   of the way until the reader has actually started reading, and it never
   covers the header because the nav sits above it in the stacking order. */
export default function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let ticking = false;
    const read = () => {
      ticking = false;
      setShow(window.scrollY > 360);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="mobile-cta" data-show={show || undefined}>
      <a className="mobile-cta-call" href={`tel:${PHONE}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
        </svg>
        Call
      </a>
      <a
        className="mobile-cta-wa"
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.8 9.8 0 0 0 4.68 1.2h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.48 2 12.04 2Zm5.76 14.06c-.24.68-1.4 1.3-1.94 1.34-.5.05-.98.23-3.3-.7-2.76-1.1-4.5-3.9-4.64-4.08-.13-.18-1.1-1.46-1.1-2.78 0-1.32.7-1.97.94-2.24.25-.27.54-.34.72-.34h.52c.17 0 .4-.06.62.47.24.56.8 1.94.87 2.08.07.14.12.3.02.48-.1.18-.15.3-.3.46l-.44.5c-.15.15-.3.32-.13.62.17.3.76 1.24 1.62 2 1.12.98 2.06 1.28 2.36 1.43.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.24.66-.15.27.1 1.7.8 1.99.95.3.15.5.22.57.34.07.13.07.74-.17 1.42Z" />
        </svg>
        WhatsApp
      </a>
      <Link className="gold-btn mobile-cta-demo" href="/contact">
        Request a Demo <span aria-hidden="true">&rarr;</span>
      </Link>
    </div>
  );
}
