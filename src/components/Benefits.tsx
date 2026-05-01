import './Benefits.css';

interface Benefit {
  icon: string;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    icon: '💎',
    title: 'Calidad',
    description: 'Tela premium seleccionada con los mejores estándares de durabilidad',
  },
  {
    icon: '☁️',
    title: 'Comodidad',
    description: 'Diseño ergonómico que se adapta a tu cuerpo para máxima comodidad',
  },
  {
    icon: '✨',
    title: 'Estilo',
    description: 'Diseños modernos que se adaptan a cualquier ocasión y personalidad',
  },
];

export const Benefits = () => {
  return (
    <section className="benefits section">
      <div className="container">
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card fade-in">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
