import React from "react";
import { Lock } from "lucide-react"; // librería de íconos moderna

import "../styles/Navbar.css";

const Navbar = ({ onLockClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-center">
        <h1 className="brand-name">Namimami</h1>
      </div>
      <div className="navbar-right">
        <Lock className="lock-icon" onClick={onLockClick} />
      </div>
    </nav>
  );
};

export default Navbar;
