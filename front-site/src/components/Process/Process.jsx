import './Process.css'
import Icon1 from '../../assets/icon1.png'
import Icon2 from '../../assets/icon2.png'
import Icon3 from '../../assets/icon3.png'
import Icon4 from '../../assets/icon4.png'
import Icon5 from '../../assets/icon5.png'


function Process(){
    return(
        <div className="container">
            <div className="title">
                <h2>Processo de Aplicação de Painel Monolítico</h2>
            </div>

            <section className="timeline">
                <div className="timeline-item">
                    <div className="icon">
                        <img src={Icon1} alt="Montagem dos Painéis" />
                    </div>
                    <div className="content">
                        <h2>Montagem dos Painéis</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                        <button>Assistir o vídeo</button>
                    </div>
                </div>
                <div className="timeline-item">
                    <div className="icon">
                        <img src={Icon2} alt="Fixação e Amarração" />
                    </div>
                    <div className="content">
                        <h2>Fixação e Amarração</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                        <button>Assistir o vídeo</button>
                    </div>
                </div>
                <div className="timeline-item">
                    <div className="icon">
                        <img src={Icon3} alt="Instalação Elétrica e Hidráulica" />
                    </div>
                    <div className="content">
                        <h2>Instalação Elétrica e Hidráulica</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                        <button>Assistir o vídeo</button>
                    </div>
                </div>
                <div className="timeline-item">
                    <div className="icon">
                        <img src={Icon4} alt="Projeção do Concreto" />
                    </div>
                    <div className="content">
                        <h2>Projeção do Concreto</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                        <button>Assistir o vídeo</button>
                    </div>
                </div>
                <div className="timeline-item">
                    <div className="icon">
                        <img src={Icon5} alt="Acabamentos" />
                    </div>
                    <div className="content">
                        <h2>Acabamentos</h2>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed diam nonummy.</p>
                        <button>Assistir o vídeo</button>
                    </div>
                </div>
            </section>
        </div>
    )
}
export default Process