import React from "react";
import { motion } from "framer-motion";
import { Book } from "lucide-react"; // icono de corazón
import "../styles/Philosophy.css";

const Philosophy = () => {
  return (
    <section className="philosophy" id="philosophy">
      <motion.div
        className="philosophy-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <Book className="philosophy-icon" size={48} color="var(--amethyst)" />
        <h2>Nuestra Filosofía</h2>
        <p>
          En Namimami creemos que la maternidad no tiene por qué ser perfecta,
          solo auténtica. Creemos en los abrazos, en las pequeñas victorias y en
          el amor como punto de partida. Por eso, cada producto y cada palabra
          nace desde la empatía.
        </p>
      </motion.div>
    </section>
  );
};

export default Philosophy;
