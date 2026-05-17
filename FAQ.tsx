const FAQ = [
  {
    q: 'AI bazar Azərbaycan nədir?',
    a: 'İlk Azərbaycan AI marketplace platformasıdır. Yerli və beynəlxalq süni intellekt həllərini bir yerdə toplayır — kəşf et, sına, abunə ol.',
  },
  {
    q: 'Pulsuz istifadə edə bilərəmmi?',
    a: 'Bəli. Başlanğıc paketi tamamilə pulsuzdur və ayda 100 sorğu daxildir. Heç bir kart məlumatı tələb olunmur.',
  },
  {
    q: 'Alətlər Azərbaycan dilini başa düşürmü?',
    a: 'Bəli. Bütün partnyor alətlər Azərbaycan dilində işləyir. NeuroChat AZ və SəsCloner AZ kimi yerli həllər xüsusi olaraq dilimiz üçün optimallaşdırılıb.',
  },
  {
    q: 'Ödəniş üsulları hansılardır?',
    a: 'Yerli kartlar (Visa, Mastercard, Mir), bank köçürməsi və korporativ fakturalandırma. Bütün ödənişlər manatla aparılır.',
  },
  {
    q: 'İstənilən vaxt ləğv edə bilərəmmi?',
    a: 'Əlbəttə. Hesab parametrlərindən bir kliklə ləğv et. Gizli ödəniş yoxdur, cəza yoxdur.',
  },
  {
    q: 'Şirkətim üçün xüsusi AI agent qurula bilərmi?',
    a: 'Bəli, Biznes paketində bu xidmət daxildir. Bizimlə əlaqə saxla — komandamız sənin proseslərinə uyğun agent hazırlasın.',
  },
  {
    q: 'Məlumatlarım təhlükəsizdirmi?',
    a: 'Tam şəkildə. SSL şifrələnməsi, GDPR uyğunluğu və yerli serverlər. Sənin məlumatın heç vaxt üçüncü tərəflərlə paylaşılmır.',
  },
];

export function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="container faq-wrap">
        <div className="section-head left">
          <span className="kicker">// 05 — FAQ</span>
          <h2 className="section-title">
            Tez-tez verilən <span className="gradient-text">suallar.</span>
          </h2>
          <p className="section-sub">
            Cavabı tapmadın? <a href="#contact">Bizə yaz.</a>
          </p>
        </div>

        <div className="faq-list">
          {FAQ.map((f) => (
            <details key={f.q} className="faq-item glass">
              <summary>
                {f.q} <span className="faq-icon">+</span>
              </summary>
              <div className="faq-body">{f.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
