import { Link } from 'react-router-dom'

import './Process.css'
import Icon1 from '../../assets/icon1.png'
import Icon2 from '../../assets/icon2.png'
import Icon3 from '../../assets/icon3.png'
import Icon4 from '../../assets/icon4.png'
import Icon5 from '../../assets/icon5.png'
import ThumbVideo from '../../assets/thumbvideo.png'
import Arrow from '../../assets/arrow.png'

function Process(){
    return(
        <main className="process-page">
            <div className="container">
                <div className="title">
                    <h2>Processo de Aplicação de Painel Monolítico</h2>
                </div>

                <section className="timeline grid grid-cols-5 items-center justify-center">
                    <div className="timeline-item">
                        <div className="grid justify-center icon-group">
                            <h3>Montagem dos Painéis</h3>
                            <img src={Icon1} alt="Montagem dos Painéis" />
                        </div>
                        <div className="video-group">
                            <img src={ThumbVideo} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span>Assistir ao Vídeo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="grid justify-center icon-group">
                            <h3>Fixação e Amarração</h3>
                            <img src={Icon2} alt="Fixação e Amarração" />
                        </div>
                        <div className="video-group">
                            <img src={ThumbVideo} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span>Assistir ao Vídeo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="grid justify-center icon-group">
                            <h3>Instalação Elétrica e Hidráulica</h3>
                            <img src={Icon3} alt="Instalação Elétrica e Hidráulica" />
                        </div>
                        <div className="video-group">
                            <img src={ThumbVideo} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span>Assistir ao Vídeo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="grid justify-center icon-group">
                            <h3>Projeção do Concreto</h3>
                            <img src={Icon4} alt="Projeção do Concreto" />
                        </div>
                        <div className="video-group">
                            <img src={ThumbVideo} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span>Assistir ao Vídeo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="grid justify-center icon-group">
                            <h3>Acabamentos</h3>
                            <img src={Icon5} alt="Acabamentos" />
                        </div>
                        <div className="video-group">
                            <img src={ThumbVideo} alt="" />
                            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span>Assistir ao Vídeo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    )
}
export default Process