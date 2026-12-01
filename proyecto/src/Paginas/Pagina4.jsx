import '../estilos2.css';

function Pagina4() {

    return (
        <div>
            <div
                className="accordion accordion-flush acordeon-navidad rounded overflow-hidden shadow my-4"
                id="accordionFlushExample"
            >
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button
                            className="accordion-button collapsed fw-semibold"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#flush-collapseOne"
                            aria-expanded="false"
                            aria-controls="flush-collapseOne"
                        >
                            Tradiciones y adornos navideños
                        </button>
                    </h2>
                    <div
                        id="flush-collapseOne"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionFlushExample"
                    >
                        <div className="accordion-body">
                            El árbol de Navidad, las luces cálidas y las coronas representan la
                            celebración, la unión familiar y el espíritu acogedor de fin de año.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button
                            className="accordion-button collapsed fw-semibold"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#flush-collapseTwo"
                            aria-expanded="false"
                            aria-controls="flush-collapseTwo"
                        >
                            Sabores y cena de Navidad
                        </button>
                    </h2>
                    <div
                        id="flush-collapseTwo"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionFlushExample"
                    >
                        <div className="accordion-body">
                            Galletas de jengibre, pan dulce, pasteles y bebidas calientes suelen
                            acompañar la mesa festiva junto con velas y centros de mesa.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button
                            className="accordion-button collapsed fw-semibold"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#flush-collapseThree"
                            aria-expanded="false"
                            aria-controls="flush-collapseThree"
                        >
                            Curiosidades de la temporada
                        </button>
                    </h2>
                    <div
                        id="flush-collapseThree"
                        className="accordion-collapse collapse"
                        data-bs-parent="#accordionFlushExample"
                    >
                        <div className="accordion-body">
                            La Navidad se celebra el 25 de diciembre y combina costumbres
                            históricas, música, regalos y reuniones en distintas partes del mundo.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Pagina4;