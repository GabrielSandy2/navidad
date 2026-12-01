import pcarta from '../Imagenes/Feliz-Navidad.avif';
import scarta from '../Imagenes/Feliz-Navidad2.jpg';

function Principal() {
    return (
        <div>
            <div>
                <h1>Bienvenida</h1>
            </div>

            <div class="container text-center">
                <div class="row">
                    <div class="col">
                        <div className="card mx-auto" style={{ width: "18rem" }}>
                            <img src={pcarta} className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">Feliz Navidad</h5>
                                <p className="card-text">Deseándoles unas fiestas llenas de alegría y un nuevo año con oportunidades maravillosas.</p>
                            </div>
                        </div>
                    </div>
                    <div class="col">
                        <div class="card text-bg-dark">
                            <img src={scarta} class="card-img" alt="..."/>
                                <div class="card-img-overlay">
                                    <h5 class="card-title">Merry Christmas</h5>
                                </div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    );
}
export default Principal;