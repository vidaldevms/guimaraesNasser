import './Faq.css'

function Faq(){
    return(
        <section className="faq">
            <div className="container">            
                <h3>FAQ</h3>
                <h2>Perguntas Frequentes</h2>

                <div className="container-faq">
                    <div className="faq-item">
                        <div className="faq-question" onclick="toggleAnswer(1)">
                            <span>O painel substitui alvenaria tradicional?</span>
                            <span className="arrow">&#x2193;</span>
                        </div>
                        <div className="faq-answer" id="answer-1">
                            <p>Sim, o painel monolítico pode substituir a alvenaria tradicional, proporcionando maior rapidez na construção e eficiência.</p>
                        </div>
                    </div>
                    <div className="faq-item">
                        <div className="faq-question" onclick="toggleAnswer(2)">
                            <span>O painel monolítico é resistente?</span>
                            <span className="arrow">&#x2193;</span>
                        </div>
                        <div className="faq-answer" id="answer-2">
                            <p>Sim, o painel é altamente resistente, projetado para suportar cargas e condições adversas de clima e uso.</p>
                        </div>
                    </div>
                    <div className="faq-item">
                        <div className="faq-question" onclick="toggleAnswer(3)">
                            <span>Ele isola bem contra calor e ruído?</span>
                            <span className="arrow">&#x2193;</span>
                        </div>
                        <div className="faq-answer" id="answer-3">
                            <p>Sim, o painel monolítico oferece excelente isolamento térmico e acústico, proporcionando conforto térmico e redução de ruídos.</p>
                        </div>
                    </div>
                    <div className="faq-item">
                        <div className="faq-question" onclick="toggleAnswer(4)">
                            <span>Pode receber qualquer acabamento?</span>
                            <span className="arrow">&#x2193;</span>
                        </div>
                        <div className="faq-answer" id="answer-4">
                            <p>Sim, o painel monolítico pode ser finalizado com uma variedade de acabamentos, como pintura, revestimentos cerâmicos, entre outros.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
  
    )
    
}
export default Faq