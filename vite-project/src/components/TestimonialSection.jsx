import { motion } from "framer-motion";
import "../styles/TestimonialSection.css";

const testimonials = [
  {
    name: "Monserrat Cordeiro",
    relation: "Mejor amiga",
    text: "Siempre supe que Catherine haría cosas increíbles… pero esto de Namimami me hizo llorar de ternura. ¡Y ahora Noah es su crítico oficial!",
    avatar: "/Monse.jpeg", // o un emoji
  },
  {
    name: "Noah",
    relation: "Hijo de Catherine",
    text: "Gugugaga (Me encanta Namimami)",
    avatar: "/Nohencio.jpeg", // o un emoji
  },
  {
    name: "Jesus M.",
    relation: "El Donador",
    text: "…",
    avatar: "/donador.jpg", // o un icono gracioso
  },
];

const TestimonialSection = () => {
  return (
    <section className="testimonials-section">
      <h2>Lo que dicen sobre Namimami</h2>
      <div className="testimonials-container">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            className="testimonial-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
          >
            <img src={t.avatar} alt={t.name} className="testimonial-avatar" />
            <h3>{t.name}</h3>
            <h4>{t.relation}</h4>
            <p>{t.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
