'use client';

import { useState } from 'react';
import Link from 'next/link';

type Plan = {
  name: string;
  month: number;
  year: number;
  desc: string;
  feats: string[];
  featured?: boolean;
  cta: { label: string; href: string; ghost?: boolean };
};

const PLANS: Plan[] = [
  {
    name: 'Başlanğıc',
    month: 0,
    year: 0,
    desc: 'İlk addım atmaq istəyənlər üçün.',
    feats: ['5 AI alətinə giriş', 'Aylıq 100 sorğu', 'Azərbaycan dilində dəstək', 'İcma forumu'],
    cta: { label: 'Pulsuz başla', href: '/register', ghost: true },
  },
  {
    name: 'Pro',
    month: 29,
    year: 279,
    desc: 'Freelancer və kiçik komandalar üçün.',
    feats: [
      'Bütün AI alətlərinə giriş',
      'Limitsiz sorğu',
      'Prioritet sürət',
      'API açarları',
      'Premium dəstək',
    ],
    featured: true,
    cta: { label: 'Pro-ya keç', href: '/register' },
  },
  {
    name: 'Biznes',
    month: 99,
    year: 949,
    desc: 'Şirkətlər və agentliklər üçün.',
    feats: [
      'Komanda hesabları (10+)',
      'Xüsusi AI agent quraşdırma',
      'SLA & 24/7 dəstək',
      'Şəxsi menecer',
      'Hesabat & analitika',
    ],
    cta: { label: 'Bizimlə əlaqə', href: '#contact', ghost: true },
  },
];

export function Pricing() {
  const [mode, setMode] = useState<'month' | 'year'>('month');

  return (
    <section className="section" id="pricing">
      <div className="container">
        <div className="section-head">
          <span className="kicker">// 03 — Qiymət paketləri</span>
          <h2 className="section-title">
            Sadə qiymət. <span className="gradient-text">Limitsiz dəyər.</span>
          </h2>
          <p className="section-sub">İstənilən vaxt ləğv et. Gizli ödəniş yox. Manatla.</p>

          <div className="billing-toggle">
            <button
              className={mode === 'month' ? 'active' : ''}
              onClick={() => setMode('month')}
            >
              Aylıq
            </button>
            <button className={mode === 'year' ? 'active' : ''} onClick={() => setMode('year')}>
              İllik <span>−20%</span>
            </button>
          </div>
        </div>

        <div className="pricing-grid">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`price-card glass${p.featured ? ' featured' : ''}`}
            >
              {p.featured && <div className="badge-featured">★ Ən populyar</div>}
              <div className="price-name">{p.name}</div>
              <div className="price-amount">
                <span className="price-currency">₼</span>
                <span
                  className="price-value"
                  style={{
                    display: 'inline-block',
                    transition: 'transform 0.3s var(--ease), opacity 0.3s',
                  }}
                >
                  {mode === 'month' ? p.month : p.year}
                </span>
                <span className="price-period">{mode === 'month' ? '/ ay' : '/ il'}</span>
              </div>
              <p className="price-desc">{p.desc}</p>
              <ul className="price-feats">
                {p.feats.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link
                href={p.cta.href}
                className={`${p.cta.ghost ? 'btn-ghost' : 'btn-primary'} full`}
              >
                {p.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
