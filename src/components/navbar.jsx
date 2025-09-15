// src/Navbar.jsx
import "./styles.css";

function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-logo">MiFrontend</h1>
      <div className="navbar-links">
        <a href="#">Inicio</a>
        <a href="#">Servicios</a>
        <a href="#">Contacto</a>
        <a href="#">Perfil</a>
      </div>
    </nav>
  );
}

export default Navbar;
