import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './estilos.css';
import Principal from "./Paginas/Principal";
import Pagina2 from "./Paginas/Pagina2";
import Pagina3 from "./Paginas/Pagina3";
import Pagina4 from "./Paginas/Pagina4";
import Pagina5 from "./Paginas/Pagina5";

export default function Inicio() {
  return (
    <div className="border Padre">
      <div className="titulos border">
        <h2>Titulos</h2>
      </div>

      <BrowserRouter>
        <div className="Menu border menu-navidad d-flex justify-content-center flex-wrap gap-4 py-2">
          <nav style={{ display: "flex", gap: "12px" }}>
            <Link to="/"><h2>Principal</h2></Link>
            <Link to="/pagina-1"><h2>Página 2</h2></Link>
            <Link to="/pagina-2"><h2>Página 3</h2></Link>
            <Link to="/pagina-3"><h2>Página 4</h2></Link>
            <Link to="/pagina-4"><h2>Página 5</h2></Link>
          </nav>
        </div>

        <div className="contenido">
          <div className="container text-center">
            <div className="row">
              <div className="col-7 border">
                <Routes>
                  <Route path="/" element={<Principal />} />
                  <Route path="/pagina-1" element={<Pagina2 />} />
                  <Route path="/pagina-2" element={<Pagina3 />} />
                  <Route path="/pagina-3" element={<Pagina4 />} />
                  <Route path="/pagina-4" element={<Pagina5 />} />
                </Routes>
              </div>
              <div className="col-5 border d-flex flex-column justify-content-center align-items-center">
                <h2>GMAIL: loremipsum@gmail.com</h2>
                <h2>Instagram: @lorem_ipsum_206</h2>
                <h2>Facebook: Lorem Ipsum</h2>
              </div>
            </div>
          </div>
        </div>
      </BrowserRouter>

      <div className="border">
        <p>Sander Gabriel Sandi Muñoz</p>
      </div>
    </div>
  );
}