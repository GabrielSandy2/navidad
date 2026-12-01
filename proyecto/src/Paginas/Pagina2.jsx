import imagenp from '../Imagenes/PD1.jfif';
import imagens from '../Imagenes/PD2.jfif';
import imagent from '../Imagenes/PD3.jfif';

function Pagina2() {
    return (
        <div>
            <div id="carouselExampleFade" className="carousel slide carousel-fade">
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src={imagenp} className="d-block w-100" style={{ height: '455px' }} alt="..."/>
                    </div>
                    <div className="carousel-item">
                        <img src={imagens} className="d-block w-100" style={{ height: '455px' }} alt="..."/>
                    </div>
                    <div className="carousel-item">
                        <img src={imagent} className="d-block w-100" style={{ height: '455px' }} alt="..."/>
                    </div>
                </div>
                <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleFade" data-bs-slide="next">
                    <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Next</span>
                </button>
            </div>
        </div>
    );
}
export default Pagina2;