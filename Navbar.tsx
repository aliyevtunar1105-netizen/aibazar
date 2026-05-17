'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useSession, signOut } from 'next-auth/react';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { data: session, status } = useSession();
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      const pct = total > 0 ? (h.scrollTop / total) * 100 : 0;
      if (progressRef.current) progressRef.current.style.width = pct + '%';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
        <div className="container nav-inner">
          <Link href="/#home" className="logo" onClick={close}>
            <span className="logo-mark">◆</span>
            <span className="logo-text">
              AI bazar <em>Azərbaycan</em>
            </span>
          </Link>

          <nav className={`nav-links${open ? ' open' : ''}`}>
            <Link href="/#marketplace" onClick={close}>
              Marketplace
            </Link>
            <Link href="/#assistant" onClick={close}>
              AI Asistent
            </Link>
            <Link href="/#pricing" onClick={close}>
              Qiymətlər
            </Link>
            <Link href="/#testimonials" onClick={close}>
              Rəylər
            </Link>
            <Link href="/#faq" onClick={close}>
              FAQ
            </Link>
            <Link href="/#contact" onClick={close}>
              Əlaqə
            </Link>

            {status === 'authenticated' && session?.user ? (
              <>
                <Link href="/dashboard" className="btn-primary nav-cta" onClick={close}>
                  Dashboard →
                </Link>
              </>
            ) : (
              <>
                <Link href="/login" onClick={close}>
                  Giriş
                </Link>
                <Link href="/register" className="btn-primary nav-cta" onClick={close}>
                  Qeydiyyat →
                </Link>
              </>
            )}
          </nav>

          <button
            className={`burger${open ? ' open' : ''}`}
            aria-label="Menyu"
            onClick={() => setOpen((v) => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <div className="scroll-progress" ref={progressRef}></div>
    </>
  );
}
