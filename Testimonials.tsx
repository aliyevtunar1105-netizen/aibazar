const ITEMS = [
  {
    quote:
      '"Marketinq komandam həftədə 15 saat qənaət etdi. KontentKit hər şeyi dəyişdi."',
    initials: 'LƏ',
    bg: 'linear-gradient(135deg,#6366f1,#a855f7)',
    name: 'Leyla Əliyeva',
    role: 'CMO, TechFlow Baku',
  },
  {
    quote:
      '"Restoran biznesimdə müştəri rəyləri avtomatlaşdı. Bir ayda 4.8 ulduza çatdıq."',
    initials: 'RM',
    bg: 'linear-gradient(135deg,#06b6d4,#10b981)',
    name: 'Rauf Məmmədov',
    role: 'Sahibkar, Şüvəlan',
  },
  {
    quote:
      '"DataPilot sayəsində maliyyə hesabatlarımı saniyələrdə hazırlayıram. Sehrdir."',
    initials: 'NH',
    bg: 'linear-gradient(135deg,#f43f5e,#f59e0b)',
    name: 'Nigar Həsənli',
    role: 'CFO, Caspian Logistics',
  },
  {
    quote:
      '"Azərbaycan dilində səs klonlama — nəhayət! Podkastım yeni səviyyəyə qalxdı."',
    initials: 'EQ',
    bg: 'linear-gradient(135deg,#a855f7,#ec4899)',
    name: 'Elvin Qasımov',
    role: 'Podkast aparıcısı',
  },
  {
    quote:
      '"Onlayn mağazam üçün məhsul təsvirləri 10 dəfə sürətli yazılır. Satış 32% artdı."',
    initials: 'AS',
    bg: 'linear-gradient(135deg,#10b981,#06b6d4)',
    name: 'Aysel Sadıqova',
    role: 'E-ticarət sahibi',
  },
  {
    quote: '"Şirkətimizdə 40 nəfərlik komanda Pro paketdən istifadə edir. ROI inanılmazdır."',
    initials: 'TA',
    bg: 'linear-gradient(135deg,#f59e0b,#f43f5e)',
    name: 'Turan Abbasov',
    role: 'CEO, NextWave Agency',
  },
];

export function Testimonials() {
  return (
    <section className="section" id="testimonials">
      <div className="container">
        <div className="section-head">
          <span className="kicker">// 04 — Rəylər</span>
          <h2 className="section-title">
            İnsanlar nə <span className="gradient-text-2">deyir?</span>
          </h2>
          <p className="section-sub">Bakıdan Qubaya — minlərlə istifadəçi.</p>
        </div>

        <div className="testimonials-grid">
          {ITEMS.map((t) => (
            <figure key={t.name} className="testimonial glass">
              <blockquote>{t.quote}</blockquote>
              <figcaption>
                <div className="avatar" style={{ background: t.bg }}>
                  {t.initials}
                </div>
                <div>
                  <div className="t-name">{t.name}</div>
                  <div className="t-role">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
