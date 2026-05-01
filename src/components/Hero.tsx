import './Hero.css';
import logoPotada from '../assets/image/logo_portada.jpeg';

export const Hero = () => {
  return (
    <section id="inicio" className="hero section">
      <div className="container hero-content">
        <div className="hero-image fade-in">
          <img src={logoPotada} alt="MatiKaJeans Portada" className="hero-portada" />
        </div>
        <div className="hero-text fade-in">
          <a href="#productos" className="btn-primary btn-large" style={{ textDecoration: 'none', display: 'inline-block' }}>Ver colección</a>
        </div>
      </div>
    </section>
  );
};
