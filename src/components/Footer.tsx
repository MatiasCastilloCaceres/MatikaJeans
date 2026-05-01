import './Footer.css';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>MatiKaJeans</h3>
            <p>Jeans de calidad, con estilo y comodidad para todas.</p>
          </div>
          
          <div className="footer-section">
            <h4>Síguenos</h4>
            <div className="footer-social">
              <a href="https://www.instagram.com/matikajeans?igsh=MWUxdWdmeW44Y292aA==" title="Instagram" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://www.facebook.com/share/1AtzhPU4pf/" title="Facebook" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="#" title="TikTok">TikTok</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Contacto</h4>
            <div className="footer-contact">
              <p>📧 info@matikajeans.com</p>
              <p>💬 WhatsApp activo 24/7</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} MatiKaJeans. Todos los derechos reservados.</p>
        </div>
      </div>

      <button onClick={scrollToTop} className="scroll-to-top-floating" title="Volver al inicio">
        ↑
      </button>
    </footer>
  );
};
