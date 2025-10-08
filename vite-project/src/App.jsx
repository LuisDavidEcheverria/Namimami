import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Philosophy from "./components/Philosophy";
import Products from "./components/Products";
import FounderSection from "./components/FounderSection";
import TestimonialsSection from "./components/TestimonialSection";
import Footer from "./components/Footer";
import Carta from "./components/Carta";

function App() {
  const [showCarta, setShowCarta] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [error, setError] = useState("");

  const correctPassword = "Amor2025";

  const handleUnlock = () => {
    if (passwordInput === correctPassword) {
      setShowCarta(true);
      setIsModalOpen(false);
      setError("");
    } else {
      setError("Contraseña incorrecta 💔");
    }
  };

  return (
    <div className="App">
      <Navbar onLockClick={() => setIsModalOpen(true)} />

      {/* Modal de contraseña */}
      {isModalOpen && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>Ingresa la contraseña 💌</h2>
            <input
              type="password"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="Tu contraseña secreta"
            />
            <button onClick={handleUnlock}>Desbloquear</button>
            {error && <p className="error">{error}</p>}
          </div>
        </div>
      )}

      <div className="main-content">
        <Hero />
        <section id="filosofia">
          <Philosophy />
        </section>
        <Products />
        <FounderSection />
        <TestimonialsSection />

        {/* Carta secreta antes del footer */}
        {showCarta && <Carta onClose={() => setShowCarta(false)} />}
      </div>

      <Footer />
    </div>
  );
}

export default App;
