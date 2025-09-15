import "./styles.css";
import Navbar from "./Navbar.jsx";

function Home() {
  return (
    <div className="home-container">
      {/* Navbar */}
      <Navbar />

      {/* Sección principal */}
      <main className="home-main">
        <h2>Bienvenido a la Página Principal 🎉</h2>
        <p>
          Esta es una página de inicio simple y linda hecha con React y CSS.
          Podés personalizarla fácilmente para mostrar tus proyectos, servicios
          o cualquier información que quieras compartir.
        </p>

        <button className="btn-home">Ver más</button>

        <div className="card">
          <h3>Sobre Nosotros</h3>
          <p>
            Somos un equipo apasionado por la tecnología, creando proyectos
            modernos y funcionales. 🚀
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <p>© {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}

export default Home;
