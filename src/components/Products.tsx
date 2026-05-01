import { useState, useEffect } from 'react';
import './Products.css';
import brooke from '../assets/image_pantalones/modelo_brooke_frente.jpeg';
import brooke2 from '../assets/image_pantalones/modelo_brooke.jpeg';
import megan from '../assets/image_pantalones/modelo_megan_frente.jpeg';
import megan2 from '../assets/image_pantalones/modelo_megan.jpeg';
import khloe from '../assets/image_pantalones/modelo_khloe_frente.jpeg';
import khloe2 from '../assets/image_pantalones/modelo_khloe.jpeg';
import sloane from '../assets/image_pantalones/modelo_sloane_frente.jpeg';
import sloane2 from '../assets/image_pantalones/modelo_sloane_espalda.jpeg';

interface Product {
  id: number;
  name: string;
  price: string;
  images: string[];
}

const products: Product[] = [
  { 
    id: 1, 
    name: 'Modelo MatiKa Brooke', 
    price: '$22.990', 
    images: [brooke, brooke2]
  },
  { 
    id: 2, 
    name: 'Modelo MatiKa Megan', 
    price: '$22.990', 
    images: [megan, megan2]
  },
  { 
    id: 3, 
    name: 'Modelo Matika Khloe', 
    price: '$22.990', 
    images: [khloe, khloe2]
  },
  { 
    id: 4, 
    name: 'Modelo MatikaSloane', 
    price: '$22.990', 
    images: [sloane, sloane2]
  },
];

export const Products = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState<{[key: number]: number}>({
    1: 0,
    2: 0,
    3: 0,
    4: 0,
  });

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const intervals: ReturnType<typeof setInterval>[] = [];

    products.forEach((product, index) => {
      const timeoutId = setTimeout(() => {
        const intervalId = setInterval(() => {
          setCurrentImageIndex(prev => ({
            ...prev,
            [product.id]: (prev[product.id] + 1) % product.images.length
          }));
        }, 5000);
        intervals.push(intervalId);
      }, index * 1000);
      timeouts.push(timeoutId);
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
      intervals.forEach(interval => clearInterval(interval));
    };
  }, []);

  return (
    <section id="productos" className="products section">
      <div className="container">
        <h2 className="section-title">Nuestros Productos</h2>
        <p className="section-subtitle">Jeans de calidad, cómodos y con estilo</p>
        
        <div className="products-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card fade-in">
              <div className="product-image-container">
                <div className="product-image">
                  <img 
                    src={product.images[currentImageIndex[product.id]]} 
                    alt={product.name} 
                  />
                </div>
                <div className="image-indicators">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      className={`indicator ${index === currentImageIndex[product.id] ? 'active' : ''}`}
                      onClick={() => setCurrentImageIndex(prev => ({
                        ...prev,
                        [product.id]: index
                      }))}
                      aria-label={`Ver imagen ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <button className="btn-buy">Comprar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
