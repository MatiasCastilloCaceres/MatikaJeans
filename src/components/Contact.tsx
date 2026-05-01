import './Contact.css';

export const Contact = () => {
  const whatsappNumber = '56912345678'; // TODO: Reemplazar con el número de WhatsApp real de MatiKaJeans (incluir código de país)
  const whatsappMessage = 'Hola! Me gustaría hacer un pedido de jeans de MatiKaJeans';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section id="contacto" className="contact section">
      <div className="container contact-content">
        <h2>¿Listo para tu nuevo jeans?</h2>
        <p>Contacta con nosotras para hacer tu pedido</p>
        
        <div className="contact-buttons">
          <a href={whatsappLink} className="btn-whatsapp" target="_blank" rel="noopener noreferrer">
            <span className="whatsapp-icon">💬</span> Escribir por WhatsApp
          </a>
        </div>

        <div className="contact-info">
          <p>O encuentra nuestras redes sociales:</p>
          <div className="social-links">
            <a href="https://www.instagram.com/matikajeans?igsh=MWUxdWdmeW44Y292aA==" title="Instagram" target="_blank" rel="noopener noreferrer">📷 Instagram</a>
            <a href="https://www.facebook.com/share/1AtzhPU4pf/" title="Facebook" target="_blank" rel="noopener noreferrer">👍 Facebook</a>
          </div>
        </div>
      </div>
    </section>
  );
};
