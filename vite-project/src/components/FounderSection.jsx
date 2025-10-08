import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import "../styles/FounderSection.css";

const text = `Catherine Jacome es el corazón de Namimami. Inspirada por su hijo Noah,
ha transformado su amor y maternidad en un propósito: acompañar, abrazar
y recordar que ser mamá no necesita ser perfecto, solo sincero. 
Con su visión también floreció Sakura, un reflejo de su ternura en forma de flores.`;

const textAnimation = {
  hidden: { opacity: 1 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: i * 0.1,
    },
  }),
};

const letterAnimation = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const FounderSection = () => {
  return (
    <section className="founder-section" id="fundadora">
      <motion.div
        className="founder-content"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="founder-image"
          initial={{ scale: 1.05, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <img
            src="/miamor.jpeg"
            alt="Catherine Jacome, fundadora de Namimami"
          />
        </motion.div>

        <div className="founder-text">
          <h2>
            <Heart className="icon" /> Nuestra fundadora
          </h2>
          <h3>Catherine Jacome</h3>
          <motion.p
            variants={textAnimation}
            initial="hidden"
            whileInView="visible"
          >
            {text.split("").map((char, index) => (
              <motion.span key={index} variants={letterAnimation}>
                {char}
              </motion.span>
            ))}
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
};

export default FounderSection;
