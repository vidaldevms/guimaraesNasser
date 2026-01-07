import { Link } from 'react-router-dom'
import './Slider.css'

import ImageCarousel from '../../assets/imageCarousel.png'
import Arrow from '../../assets/arrow.png'
import ArrowDown from '../../assets/arrowdown.png'

function Slider(){
    return(
        
        <>
            <div className="carouselHome">
                <div className="container">
                    <div className="al-center d-flex jc-space-between">
                        <div className="text">
                            <h1>
                                Painel Monolítico: <br /> Eficiência, <br /> Segurança e Alto Desempenho
                            </h1>
                            <h2>
                                Conheça o sistema construtivo que transforma obras em soluções mais rápidas, econômicas e com desempenho térmico superior.
                            </h2>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span>Saiba mais sobre o Painel Monolítico</span>
                                <img src={Arrow} alt="" />                                
                            </Link>
                        </div>

                        <div className="imageCarousel">
                            <img src={ImageCarousel} alt="" />
                        </div>
                    </div>
                </div>
                <div id="section-1" className="scroll-box">
                    <a id="scroll-btn" href="#presentation">
                        <img src={ArrowDown} alt="" />
                    </a>
                </div>
            </div>
        </>
    )
}
export default Slider