'use client';

import { useEffect, useRef, useState, FormEvent } from 'react';

type Msg = { who: 'bot' | 'user'; text: string };

const RESPONSES: { keys: string[]; reply: string }[] = [
  {
    keys: ['kontent', 'mətn', 'post', 'reklam', 'yazı', 'blog'],
    reply:
      'Kontent üçün ən güclü 3 alət:<br/>→ <em>KontentKit</em> — sosial media və reklam mətnləri<br/>→ <em>BloqMaster AZ</em> — uzun bloq postları<br/>→ <em>SEO Bot</em> — açar söz analizi',
  },
  {
    keys: ['səs', 'ses', 'audio', 'klon', 'podkast', 'dublyaj'],
    reply:
      'Səs üzrə tövsiyəm:<br/>→ <em>SəsCloner AZ</em> — Azərbaycan dilində səs klonlama<br/>→ <em>PodPilot</em> — podkast emalı<br/>→ <em>DublajAI</em> — avtomatik dublyaj',
  },
  {
    keys: ['biznes', 'şirkət', 'kiçik', 'startup', 'sahibkar', 'müəssisə'],
    reply:
      'Kiçik biznes üçün <strong>Pro paket</strong> ideal seçimdir:<br/>→ <em>NeuroChat AZ</em> — müştəri xidməti<br/>→ <em>DataPilot</em> — hesabatlar<br/>→ <em>ShopBrain</em> — onlayn satış',
  },
  {
    keys: ['pulsuz', 'sərbəst', 'bedava', 'free'],
    reply:
      'Pulsuz alətlərimiz:<br/>→ <em>Başlanğıc paket</em> — ayda 100 sorğu pulsuz<br/>→ <em>NeuroChat AZ Lite</em> — sadə chatbot<br/>→ <em>KontentKit Free</em> — ayda 10 post',
  },
  {
    keys: ['şəkil', 'rəsm', 'dizayn', 'loqo', 'image', 'foto'],
    reply:
      'Vizual üçün:<br/>→ <em>Vizual Studio AI</em> — mətndən şəkil<br/>→ <em>LoqoLab</em> — loqotip generatoru<br/>→ <em>BrandKit AZ</em> — tam brendinq',
  },
  {
    keys: ['hesabat', 'data', 'analiz', 'excel', 'tablica'],
    reply:
      'Məlumat analizi üçün:<br/>→ <em>DataPilot</em> — Excel/CSV sorğuları<br/>→ <em>Insightra</em> — biznes analitikası<br/>→ <em>ChartGen</em> — qrafik yaratma',
  },
  {
    keys: ['salam', 'salm', 'necəsən', 'kimsən'],
    reply:
      'Salam! Mən <strong>Bazar AI</strong>. Sənə hansı sahədə kömək edə bilərəm? Kontent, biznes, dizayn, səs, məlumat — soruşmaqdan çəkinmə.',
  },
  {
    keys: ['qiymət', 'ödəniş', 'paket', 'manat', 'neçəyə'],
    reply:
      'Paketlərimiz:<br/>→ <em>Başlanğıc</em> — pulsuz<br/>→ <em>Pro</em> — 29 ₼/ay<br/>→ <em>Biznes</em> — 99 ₼/ay<br/>İllik ödənişdə 20% endirim var.',
  },
];

const CHIPS = [
  { q: 'Kontent yaratmaq üçün ən yaxşı alət?', label: 'Kontent yaratmaq' },
  { q: 'Səs klonlama necə işləyir?', label: 'Səs klonlama' },
  { q: 'Kiçik biznes üçün AI', label: 'Kiçik biznes' },
  { q: 'Pulsuz AI alətləri', label: 'Pulsuz alətlər' },
];

function findReply(text: string) {
  const t = text.toLowerCase();
  for (const r of RESPONSES) if (r.keys.some((k) => t.includes(k))) return r.reply;
  return "Maraqlı sual! Sənin üçün <strong>3 uyğun həll</strong> axtarıram... Konkret sahə (məs: kontent, dizayn, biznes) yazsan, daha dəqiq tövsiyə verə bilərəm.";
}

export function Assistant() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      who: 'bot',
      text:
        'Salam! Mən <strong>Bazar AI</strong> — sənin AI bələdçinəm. Hansı problemi həll etmək istəyirsən?',
    },
    {
      who: 'user',
      text: 'Restoranım üçün müştəri rəylərini avtomatik cavablandıran bir alət lazımdır.',
    },
    {
      who: 'bot',
      text:
        'Əla! Sənin üçün <strong>3 uyğun həll</strong> tapdım:<br/>→ <em>NeuroChat AZ</em> — Azərbaycan dilində avtomatik cavablar<br/>→ <em>ReviewPilot</em> — Google rəylərinin idarəsi<br/>→ <em>SentimentAZ</em> — rəylərin emosional analizi',
    },
  ]);
  const [input, setInput] = useState('');
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages]);

  const ask = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { who: 'user', text }]);
    setTimeout(() => {
      setMessages((m) => [...m, { who: 'bot', text: findReply(text) }]);
    }, 650);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
    setInput('');
  };

  return (
    <section className="section" id="assistant">
      <div className="container">
        <div className="section-head">
          <span className="kicker">// 02 — AI Asistent</span>
          <h2 className="section-title">
            Sənin <span className="gradient-text-2">şəxsi AI ekspertin.</span>
          </h2>
          <p className="section-sub">
            Hansı AI alətinə ehtiyacın olduğunu bilmirsən? Soruş. Bazar AI dəqiqə içində ən
            uyğununu tapsın.
          </p>
        </div>

        <div className="assistant-wrap glass">
          <div className="assistant-chat" ref={chatRef}>
            {messages.map((m, i) => (
              <div key={i} className={`msg msg-${m.who}`}>
                {m.who === 'bot' && <div className="msg-avatar">◆</div>}
                <div className="msg-bubble" dangerouslySetInnerHTML={{ __html: m.text }} />
              </div>
            ))}
          </div>

          <form className="assistant-input" onSubmit={onSubmit} autoComplete="off">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Sualını yaz... (məs: 'kontent üçün AI lazımdır')"
            />
            <button type="submit" className="btn-primary" aria-label="Göndər">
              →
            </button>
          </form>

          <div className="assistant-chips">
            {CHIPS.map((c) => (
              <button key={c.q} className="chip" onClick={() => ask(c.q)}>
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
