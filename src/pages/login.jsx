// src/Login.jsx
import { useState } from "react";
import "./styles.css";

// Agrega la prop 'onLoginSuccess' aquí
function Login({ onLoginSuccess }) {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.email === "admin@demo.com" && formData.password === "1234") {
      setMessage("✅ Login exitoso. ¡Bienvenido!");
      // Aquí, ejecuta la función que cambia la página
      onLoginSuccess();
    } else {
      setMessage("❌ Usuario o contraseña incorrectos.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Iniciar Sesión</h2>

        <label htmlFor="email">Correo</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="tuemail@ejemplo.com"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Contraseña</label>
        <input
          type="password"
          id="password"
          name="password"
          placeholder="********"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Ingresar</button>

        {message && <p className="login-message">{message}</p>}
      </form>
    </div>
  );
}

export default Login;