import './Header.css';
import logo from '../assets/image/logo.jpeg';
import { useState, useEffect } from 'react';

export const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Si estamos en el tope de la página, mostrar siempre
      if (currentScrollY < 50) {
        setIsVisible(true);
        setLastScrollY(currentScrollY);
        return;
      }

      // Si hacemos scroll hacia abajo, ocultar
      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        // Si hacemos scroll hacia arriba, mostrar
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header className={`header ${isVisible ? 'header-visible' : 'header-hidden'}`}>
      <div className="container">
        <nav className="navbar">
          <div className="logo">
            <img src={logo} alt="MatiKaJeans Logo" />
          </div>
          <ul className="nav-menu">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#productos">Productos</a></li>
            <li><a href="#contacto">Contacto</a></li>
          </ul>
          <button className="btn-primary buy-btn">Comprar ahora</button>
        </nav>
      </div>
    </header>
  );
};
