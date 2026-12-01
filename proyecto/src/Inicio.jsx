import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./estilos.css";
import Principal from "./Paginas/Principal";
import Pagina2 from "./Paginas/Pagina2";
import Pagina3 from "./Paginas/Pagina3";
import Pagina4 from "./Paginas/Pagina4";
import Pagina5 from "./Paginas/Pagina5";

export default function Inicio() {
  return (
    <div className="Padre">
      <header className="titulos border-bottom text-center">
        <p className="subtitulo-principal">Mi pagina web de navidad </p>
      </header>

      <BrowserRouter>
        <nav className="Menu menu-navidad border-bottom">
          <div className="menu-links">
            <Link className="menu-link" to="/">Inicio</Link>
            <Link className="menu-link" to="/pagina-1">Galería</Link>
            <Link className="menu-link" to="/pagina-2">Momentos</Link>
            <Link className="menu-link" to="/pagina-3">Tradiciones</Link>
            <Link className="menu-link" to="/pagina-4">Películas</Link>
          </div>
        </nav>

        <main className="contenido">
          <div className="container-xl">
            <div className="row g-4 align-items-stretch">
              <div className="col-12 col-lg-8">
                <div className="panel-principal h-100">
                  <Routes>
                    <Route path="/" element={<Principal />} />
                    <Route path="/pagina-1" element={<Pagina2 />} />
                    <Route path="/pagina-2" element={<Pagina3 />} />
                    <Route path="/pagina-3" element={<Pagina4 />} />
                    <Route path="/pagina-4" element={<Pagina5 />} />
                  </Routes>
                </div>
              </div>

              <aside className="col-12 col-lg-4">
                <div className="panel-contacto h-100">
                  <h2 className="contacto-titulo">Mis redes</h2>
                  <div className="contacto-item">
                    <span className="contacto-label">Correo</span>
                    <p>loremipsum@gmail.com</p>
                  </div>
                  <div className="contacto-item">
                    <span className="contacto-label">Instagram</span>
                    <p>@lorem_ipsum_206</p>
                  </div>
                  <div className="contacto-item">
                    <span className="contacto-label">Facebook</span>
                    <p>Lorem Ipsum</p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </main>
      </BrowserRouter>

      <footer className="pie-navidad border-top">
        <p>Sander Gabriel Sandi Muñoz</p>
      </footer>
    </div>
  );
}