import navp from '../Imagenes/Nav1.jfif';
import navs from '../Imagenes/Nav2.jfif';
import navt from '../Imagenes/Nav3.jfif';
import navc from '../Imagenes/Nav4.jfif';
import navq from '../Imagenes/Nav5.jfif';
import navse from '../Imagenes/Nav6.jfif';
import navsep from '../Imagenes/Nav7.jpg';

function Pagina3() {
  return (
    <div>
      <div className="text-center mb-4">
        <h2 className="seccion-titulo">Momentos Navideños</h2>
      </div>

      <div className="container-fluid px-0">
        <div className="row g-3 mb-3">
          <div className="col-12 col-md-8">
            <img
              src={navp}
              alt="Árbol navideño iluminado en plaza nevada de noche"
              className="galeria-img"
              style={{ height: "280px" }}
            />
          </div>
          <div className="col-12 col-md-4">
            <img
              src={navs}
              alt="Esfera navideña transparente colgada con luces cálidas"
              className="galeria-img"
              style={{ height: "280px" }}
            />
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-12 col-sm-6 col-lg-4">
            <img
              src={navt}
              alt="Decoración navideña con velas y portavelas sobre mesa"
              className="galeria-img"
              style={{ height: "220px" }}
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <img
              src={navc}
              alt="Regalos envueltos con cinta roja junto a árbol y chimenea"
              className="galeria-img"
              style={{ height: "220px" }}
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <img
              src={navq}
              alt="Mesa festiva navideña con pan dulce, pastel y vela"
              className="galeria-img"
              style={{ height: "220px" }}
            />
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-4">
            <img
              src={navse}
              alt="Joven con diadema de reno y luces junto al árbol de Navidad"
              className="galeria-img"
              style={{ height: "260px" }}
            />
          </div>
          <div className="col-12 col-md-8">
            <img
              src={navsep}
              alt="Papá Noel saludando junto a figura navideña"
              className="galeria-img"
              style={{ height: "260px" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pagina3;