import React from "react";
import { motion } from "framer-motion";
import "../styles/products.css";

// Añadimos imagen y color para cada producto
const products = [
  {
    name: "Agenda",
    description:
      "Un libro-agenda para documentar los primeros años de tu bebé, con espacios para anotar recuerdos, consejos de especialistas y momentos únicos. Distribuido en Reina Madre.",
    image: "/agenda.webp", // ruta de la imagen
    color: "var(--amethyst)",
  },
  {
    name: "Mamila",
    description:
      "Una mamila fácil de lavar, ergonómica, con materiales innovadores y seguros, pensada para acompañar los primeros meses con comodidad y un toque unico.",
    image: "/mamila.jpeg", // ruta de la imagen
    color: "var(--tiffany-blue)",
  },
  {
    name: "Pañalera",
    description:
      "Pensada para acompañarte en tu día a día sin perder tu estilo.Minimalista, funcional y con ese toque aesthetic que te recuerda que ser mamá también puede sentirse bonito",
    image: "/panalera.webp",
    color: "var(--lilac)",
  },
];

const Products = () => {
  return (
    <section className="products" id="products">
      <h2>Namimami Essentials</h2>
      <div className="products-grid">
        {products.map((product, index) => (
          <motion.div
            className="product-card"
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{
              scale: 1.05,
              y: -10,
              transition: { duration: 0.4, ease: "easeInOut" },
            }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.3, duration: 0.8 }}
          >
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>
            <h3 style={{ color: "var(--tiffany-blue)" }}>{product.name}</h3>
            <p>{product.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Products;
