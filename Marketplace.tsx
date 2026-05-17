'use client';

import { useEffect, useRef, useState } from 'react';

type Card = {
  color: string;
  tag: string;
  icon: string;
  title: string;
  desc: string;
  likes: string;
  shares: string;
  comments: string;
};

const CARDS: Card[] = [
  {
    color: '#6366f1',
    tag: '★ Trend',
    icon: '🤖',
    title: 'NeuroChat AZ',
    desc: 'Azərbaycan dilində danışan ən sürətli chatbot. Müştəri xidməti üçün hazır.',
    likes: '14.2K',
    shares: '2.8K',
    comments: '940',
  },
  {
    color: '#06b6d4',
    tag: '🔥 Yeni',
    icon: '🎨',
    title: 'Vizual Studio AI',
    desc: 'Mətndən şəkil, loqotip və brendinq. Bakı dizaynerlərinin seçimi.',
    likes: '9.1K',
    shares: '1.7K',
    comments: '412',
  },
  {
    color: '#f43f5e',
    tag: '⚡ Sürətli',
    icon: '📝',
    title: 'KontentKit',
    desc: 'Sosial media postları, reklam mətnləri və SEO — bir kliklə.',
    likes: '21.7K',
    shares: '4.4K',
    comments: '1.2K',
  },
  {
    color: '#10b981',
    tag: '💼 Biznes',
    icon: '📊',
    title: 'DataPilot',
    desc: 'Excel və CSV fayllarınızı təbii dildə sorğulayın. Hesabat saniyələrdə.',
    likes: '7.3K',
    shares: '1.1K',
    comments: '308',
  },
  {
    color: '#a855f7',
    tag: '🎙 Səs',
    icon: '🎧',
    title: 'SəsCloner AZ',
    desc: 'Azərbaycan dilində təbii səslər. Podkast, dublyaj və IVR üçün ideal.',
    likes: '11.5K',
    shares: '2.2K',
    comments: '670',
  },
  {
    color: '#f59e0b',
    tag: '🛒 E-ticarət',
    icon: '🛍',
    title: 'ShopBrain',
    desc: 'Onlayn mağazanız üçün məhsul təsvirləri, qiymət təklifləri və tövsiyələr.',
    likes: '5.9K',
    shares: '980',
    comments: '240',
  },
];

export function Marketplace() {
  const feedRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = (idx: number) => {
    const i = Math.max(0, Math.min(CARDS.length - 1, idx));
    const feed = feedRef.current;
    if (!feed) return;
    const card = feed.querySelectorAll<HTMLElement>('.tt-card')[i];
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  useEffect(() => {
    const feed = feedRef.current;
    if (!feed) return;
    const cards = feed.querySelectorAll<HTMLElement>('.tt-card');
    if (!('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && e.intersectionRatio > 0.6) {
            const idx = Array.from(cards).indexOf(e.target as HTMLElement);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { root: feed, threshold: [0.6] }
    );
    cards.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section" id="marketplace">
      <div className="container">
        <div className="section-head">
          <span className="kicker">// 01 — Marketplace</span>
          <h2 className="section-title">
            Swipe et. <span className="gradient-text">Kəşf et.</span>
          </h2>
          <p className="section-sub">
            TikTok stilində vertikal feed. Hər kart — yeni bir AI həll. Yuxarı swipe et və ya
            oxlardan istifadə et.
          </p>
        </div>

        <div className="tiktok-wrap">
          <div className="tiktok-feed" ref={feedRef} tabIndex={0}>
            {CARDS.map((c) => (
              <article
                key={c.title}
                className="tt-card glass"
                data-color={c.color}
                style={{ ['--card-color' as never]: c.color }}
              >
                <div className="tt-tag">{c.tag}</div>
                <div className="tt-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <div className="tt-meta">
                  <span>❤ {c.likes}</span>
                  <span>↗ {c.shares}</span>
                  <span>💬 {c.comments}</span>
                </div>
                <button className="btn-primary tt-btn">Sına →</button>
              </article>
            ))}
          </div>

          <div className="tt-controls">
            <button className="tt-nav" aria-label="Yuxarı" onClick={() => goTo(active - 1)}>
              ↑
            </button>
            <div className="tt-dots">
              {CARDS.map((_, i) => (
                <div
                  key={i}
                  className={`tt-dot${i === active ? ' active' : ''}`}
                  onClick={() => goTo(i)}
                ></div>
              ))}
            </div>
            <button className="tt-nav" aria-label="Aşağı" onClick={() => goTo(active + 1)}>
              ↓
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
