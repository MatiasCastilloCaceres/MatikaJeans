import './Testimonials.css';

interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'María García',
    text: 'Los jeans de MatiKaJeans son increíbles. Súper cómodos y de excelente calidad. ¡Ya compré 3 pares!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Laura Rodríguez',
    text: 'Perfecto. El ajuste es ideal y el material es muy resistente. Definitivamente volveré a comprar.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sofia Martinez',
    text: 'Me encanta el estilo minimalista y la comodidad. Recomendaría sin dudas a mis amigas.',
    rating: 5,
  },
];

export const Testimonials = () => {
  return (
    <section className="testimonials section">
      <div className="container">
        <h2 className="section-title">Lo que dicen nuestras clientes</h2>
        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card fade-in">
              <div className="stars">
                {'⭐'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-text">{testimonial.text}</p>
              <p className="testimonial-author">— {testimonial.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
