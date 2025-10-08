import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { motion } from "framer-motion";
import "../styles/Carta.css";

const Carta = ({ onClose }) => {
  const fullText = `Feliz cumpleaños, Cath 💖. ¡Muchísimas felicidades por tus 25 añitos! Te juro que eres como el vino 🍷, cada año te pones mejor 🤌.

Sé que este gesto puede no parecer gran cosa a primera vista, pero quise regalarte algo que solo tú y yo sepamos valorar. Hemos compartido tanto juntos que parece que hemos creado nuestro propio lenguaje , lleno de referencias que solo nosotros entendemos, palabras que tomamos prestadas del otro y secretos que no le hemos contado a nadie más.

Por eso quise darte esto. Sé que a veces puedo ser un chico distraído y quizá pienses que no te escucho o que no te presto atención 😅, pero créeme, lo que es importante para ti, también lo es para mí.

Por eso esta página está llena de pequeños guiños a las cosas que me contabas,tus sueños, tu visión de la maternidad y cada idea que tenías sobre Namimami. Cada color, cada detalle y cada cosa que ves aquí nace de lo que compartiste conmigo. Quise que al verla sintieras que tus sueños ya están tomando forma ✨, aunque sea en esta pequeña sorpresa que preparamos juntos.

Quiero que sepas que siempre voy a estar a tu lado, celebrando tus victorias, apoyándote en tus sueños y disfrutando cada momento contigo y con Noah. Esta carta, esta página y todo lo que hacemos juntos son solo pequeñas muestras de cuánto te admiro y cuánto te quiero 💌. Gracias por ser tú, por tu corazón, tu alegría y por enseñarme que lo más bonito de la vida es el amor❤️.`;

  const [displayedText, setDisplayedText] = useState("");
  const [showFinalFade, setShowFinalFade] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index === fullText.length) {
        clearInterval(interval);
        setTimeout(() => setShowFinalFade(true), 500); // efecto fade en última frase
      }
    }, 35); // velocidad de escritura
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="carta-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="carta-modal"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <button className="close-btn" onClick={onClose}>
          <X />
        </button>
        <div className="carta-content">
          <p>{displayedText}</p>
          {showFinalFade && (
            <motion.p
              className="final-fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5 }}
            >
              Te amo perre
            </motion.p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Carta;
