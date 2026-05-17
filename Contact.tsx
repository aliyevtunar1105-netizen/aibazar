'use client';

import { useState, FormEvent } from 'react';

export function Contact() {
  const [status, setStatus] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Ümumi sual');
  const [message, setMessage] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatus('⏳ Göndərilir...');
    setTimeout(() => {
      setStatus(
        `✓ Təşəkkürlər ${name}! Mesajınız qəbul edildi. 24 saat ərzində cavab verəcəyik.`
      );
      setName('');
      setEmail('');
      setMessage('');
      setTopic('Ümumi sual');
    }, 900);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-head">
          <span className="kicker">// 06 — Əlaqə</span>
          <h2 className="section-title">
            Birlikdə <span className="gradient-text-2">qurağ.</span>
          </h2>
          <p className="section-sub">
            Suallar, partnyorluq təklifləri, demo sorğuları — hamısı bir mesaj uzaqlığında.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info glass">
            <h3>Bizimlə əlaqə</h3>
            <ul>
              <li>
                <span>✉</span>
                <a href="mailto:hello@aibazar.az">hello@aibazar.az</a>
              </li>
              <li>
                <span>☎</span>
                <a href="tel:+994702000000">+994 70 200 00 00</a>
              </li>
              <li>
                <span>📍</span>
                <span>Bakı, Səbail r., Nizami küç. 96</span>
              </li>
              <li>
                <span>🕐</span>
                <span>B.e – Cümə · 09:00 – 19:00</span>
              </li>
            </ul>
            <div className="socials">
              <a href="#" aria-label="Twitter">𝕏</a>
              <a href="#" aria-label="LinkedIn">in</a>
              <a href="#" aria-label="Instagram">◉</a>
              <a href="#" aria-label="Telegram">✈</a>
            </div>
          </div>

          <form className="contact-form glass" onSubmit={onSubmit}>
            <div className="field">
              <label htmlFor="cName">Ad Soyad</label>
              <input
                id="cName"
                type="text"
                required
                placeholder="Adınız"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cEmail">E-poçt</label>
              <input
                id="cEmail"
                type="email"
                required
                placeholder="siz@misal.az"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cTopic">Mövzu</label>
              <select id="cTopic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option>Ümumi sual</option>
                <option>Partnyorluq</option>
                <option>Demo sorğusu</option>
                <option>Texniki dəstək</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="cMsg">Mesaj</label>
              <textarea
                id="cMsg"
                rows={4}
                required
                placeholder="Bizə hər şeyi danış..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
            <button type="submit" className="btn-primary full">
              Mesajı göndər →
            </button>
            <p className="form-status">{status}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
