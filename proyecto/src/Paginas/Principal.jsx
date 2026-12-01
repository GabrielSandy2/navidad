import pcarta from "../Imagenes/Feliz-Navidad.avif";
import scarta from "../Imagenes/Feliz-Navidad2.jpg";

function Principal() {
  return (
    <div>
      <div className="text-center mb-4">
        <h2 className="seccion-titulo">Bienvenidos a mi pagina</h2>
      </div>

      <div className="row g-4 align-items-stretch">
        <div className="col-12 col-md-6">
          <div className="card tarjeta-navidad mx-auto">
            <img
              src={pcarta}
              className="card-img-top tarjeta-imagen"
              alt="Tarjeta navideña con mensaje de Feliz Navidad"
            />
            <div className="card-body">
              <h5 className="card-title">Feliz Navidad</h5>
              <p className="card-text">
                Te deseamos unas fiestas llenas de alegría, unión y un nuevo año con
                oportunidades maravillosas.
              </p>
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6">
          <div className="tarjeta-overlay h-100">
            <img
              src={scarta}
              alt="Decoración navideña con mensaje Merry Christmas"
              style={{ objectPosition: "left center" }}
            />
            <div className="overlay-contenido">
              <h5>Merry Christmas</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Principal;