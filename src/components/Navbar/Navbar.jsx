import { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav__container container">
        <div className="nav__logo">
          <i className="ri-home-4-fill"></i>
          <span>PrimeEstate</span>
        </div>

        <nav className={`nav__menu ${open ? "show-menu" : ""}`}>
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#listings" onClick={() => setOpen(false)}>Listings</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>

        <div className="nav__toggle" onClick={() => setOpen(!open)}>
          <i className={open ? "ri-close-line" : "ri-menu-3-line"}></i>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
