'use client';

import { useEffect, useRef } from 'react';

const STATS = [
  { target: 240, label: 'AI alət' },
  { target: 58, label: 'Lokal partnyor' },
  { target: 12000, label: 'İstifadəçi' },
  { target: 99, label: '% məmnunluq' },
];

export function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrapRef.current) return;
    const counters = wrapRef.current.querySelectorAll<HTMLDivElement>('.stat-num');
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      counters.forEach((el) => {
        const target = parseInt(el.dataset.target ?? '0', 10);
        const duration = 1600;
        const startTime = performance.now();
        const isLarge = target >= 1000;
        const tick = (now: number) => {
          const t = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const v = Math.floor(eased * target);
          el.textContent = isLarge ? v.toLocaleString('az-AZ') : String(v);
          if (t < 1) requestAnimationFrame(tick);
          else
            el.textContent = isLarge
              ? target.toLocaleString('az-AZ') + '+'
              : String(target) + (target === 99 ? '' : '+');
        };
        requestAnimationFrame(tick);
      });
    };

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              start();
              io.disconnect();
            }
          });
        },
        { threshold: 0.3 }
      );
      io.observe(wrapRef.current);
    } else {
      start();
    }
  }, []);

  return (
    <section className="hero" id="home">
      <div className="container hero-inner" ref={wrapRef}>
        <div className="hero-badge glass">
          <span className="pulse-dot"></span>
          <span>İlk AI bazar Azərbaycan platforması</span>
        </div>
        <h1 className="hero-title">
          Süni intellekt indi <span className="gradient-text">bazarda</span>.
          <br />
          Sən isə <span className="gradient-text-2">qabaqda.</span>
        </h1>
        <p className="hero-sub">
          Yüzlərlə AI aləti, agenti və xidməti — bir platformada. Kəşf et, sına, inteqrasiya et. Hər
          şey Azərbaycan dilində.
        </p>
        <div className="hero-cta">
          <a href="#marketplace" className="btn-primary">
            Marketplace-i kəşf et
          </a>
          <a href="#assistant" className="btn-ghost">
            AI Asistenti sına
          </a>
        </div>
        <div className="hero-stats">
          {STATS.map((s) => (
            <div className="stat glass" key={s.label}>
              <div className="stat-num" data-target={s.target}>
                0
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
