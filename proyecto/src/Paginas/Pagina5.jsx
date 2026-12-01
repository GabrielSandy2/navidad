const peliculas = [
  {
    titulo: "Mi Pobre Angelito",
    descripcion:
      "Un clásico divertido y familiar lleno de enredos y risas para ver en diciembre.",
  },
  {
    titulo: "El Expreso Polar",
    descripcion:
      "Una historia animada con ambiente invernal, tren mágico y espíritu navideño.",
  },
  {
    titulo: "Klaus",
    descripcion:
      "Una película animada entrañable y conmovedora sobre la amistad y los regalos.",
  },
  {
    titulo: "El Grinch",
    descripcion:
      "Ideal para una tarde ligera con humor navideño y un cambio de actitud muy marcado.",
  },
];

function Pagina5() {
  return (
    <div>
      <div className="text-center mb-4">
        <h2 className="seccion-titulo">Peliculas que me gustan</h2>
      </div>

      <div className="row g-3">
        {peliculas.map((pelicula) => (
          <div className="col-12 col-md-6" key={pelicula.titulo}>
            <article className="pelicula-card">
              <h5>{pelicula.titulo}</h5>
              <p>{pelicula.descripcion}</p>
            </article>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Pagina5;