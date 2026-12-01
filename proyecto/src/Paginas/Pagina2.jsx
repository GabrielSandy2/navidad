import imagenp from "../Imagenes/PD1.jfif";
import imagens from "../Imagenes/PD2.jfif";
import imagent from "../Imagenes/PD3.jfif";

function Pagina2() {
  return (
    <div>
      <div className="text-center mb-4">
        <h2 className="seccion-titulo">Galeria de fotos</h2>
      </div>

      <div
        id="carouselExampleFade"
        className="carousel slide carousel-fade carrusel-navidad"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src={imagenp}
              className="d-block w-100"
              alt="Decoración navideña con luces cálidas"
            />
          </div>
          <div className="carousel-item">
            <img
              src={imagens}
              className="d-block w-100"
              alt="Ambiente navideño festivo"
            />
          </div>
          <div className="carousel-item">
            <img
              src={imagent}
              className="d-block w-100"
              alt="Escena navideña con detalles decorativos"
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Anterior</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleFade"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Siguiente</span>
        </button>
      </div>
    </div>
  );
}

export default Pagina2;