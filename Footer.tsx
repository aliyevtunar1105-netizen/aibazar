export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="logo-mark">◆</span>
          <span className="logo-text">
            AI bazar <em>Azərbaycan</em>
          </span>
          <p>Süni intellektin milli marketplace-i.</p>
        </div>
        <div className="footer-cols">
          <div>
            <h4>Məhsul</h4>
            <a href="#marketplace">Marketplace</a>
            <a href="#assistant">AI Asistent</a>
            <a href="#pricing">Qiymətlər</a>
          </div>
          <div>
            <h4>Şirkət</h4>
            <a href="#testimonials">Rəylər</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Əlaqə</a>
          </div>
          <div>
            <h4>Hüquqi</h4>
            <a href="#">Məxfilik</a>
            <a href="#">Şərtlər</a>
            <a href="#">Cookie</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom container">
        <span>© 2026 AI bazar Azərbaycan. Bütün hüquqlar qorunur.</span>
        <span>Bakıda ❤ ilə hazırlandı</span>
      </div>
    </footer>
  );
}
