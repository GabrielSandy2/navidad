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
            <div className="container text-center my-4">
                {/* Fila 1 */}
                <div className="row g-3 mb-3">
                    <div className="col-sm-8">
                        <img
                            src={navp}
                            alt="Árbol navideño iluminado en plaza nevada de noche"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "280px" }}
                        />
                    </div>
                    <div className="col-sm-4">
                        <img
                            src={navs}
                            alt="Esfera navideña transparente colgada con luces cálidas"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "280px" }}
                        />
                    </div>
                </div>

                {/* Fila 2 */}
                <div className="row g-3 mb-3">
                    <div className="col-sm">
                        <img
                            src={navt}
                            alt="Decoración navideña con velas y portavelas sobre mesa"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "220px" }}
                        />
                    </div>
                    <div className="col-sm">
                        <img
                            src={navc}
                            alt="Regalos envueltos con cinta roja junto a árbol y chimenea"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "220px" }}
                        />
                    </div>
                    <div className="col-sm">
                        <img
                            src={navq}
                            alt="Mesa festiva navideña con pan dulce, pastel y vela"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "220px" }}
                        />
                    </div>
                </div>

                {/* Fila 3 */}
                <div className="row g-3">
                    <div className="col-sm-4">
                        <img
                            src={navse}
                            alt="Joven con diadema de reno y luces junto al árbol de Navidad"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "260px" }}
                        />
                    </div>
                    <div className="col-sm-8">
                        <img
                            src={navsep}
                            alt="Papá Noel saludando junto a figura navideña"
                            className="img-fluid w-100 object-fit-cover rounded"
                            style={{ height: "260px" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pagina3;