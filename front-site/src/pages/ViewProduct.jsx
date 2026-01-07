import HeaderInter from "../components/Header/HeaderInter"
import Footer from "../components/Footer/Footer"

import './PainelMonolitico.css'
import './ViewProduct.css'

import TelhaEps from '../assets/telhaeps.png'
import Gallery from "../components/Gallery/Gallery"
import ImageHero from '../assets/img-hero.png'
import Faq from "../components/Faq/Faq"
import Details from "../components/Details/Details"

function ViewProduct(){
    return(
        <>
        <main className="secundary-pages">
            <HeaderInter />
            <section className="panel-info">
                <div className="panel-content">
                    <h1>EPS Telha Metálica</h1>
                    <p>
                        O encontro perfeito de inovação + economia + eficiência. O EPS (Poliestireno Expandido) é um material versátil e sustentável que, quando utilizado como núcleo em telhas metálicas, oferece uma solução superior para isolamento térmico e acústico.
                    </p>
                    <div className="buttons">
                        <a href="https://wa.me/559140082039" className="btn whatsapp">Orçamento Rápido Whats</a>
                        <a href="#" className="btn catalog">Baixar Catálogo</a>
                        <a href="#" className="btn step-by-step">Conheça o passo a passo</a>
                    </div>
                </div>
                <div class="panel-image">
                    <img src={TelhaEps} alt="Painel Monolítico" />
                </div>
            </section>
            <Gallery />

            <section className="container about-box">
                <section class="resume">
                    <div class="resume-left">
                        <h2>
                            Lorem ipsum dolor<br />
                            <span>sit amet lore</span>
                        </h2>

                        <p>
                            Lorem ipsum dolor sit amet, consectetur sadipscing elit, sed diam nonumy
                            eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
                            voluptua. At vero eos et accusam et justo duo dolores et ea rebum.
                        </p>

                        <p>
                            Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
                            Lorem ipsum dolor sit amet, consectetur sadipscing elit.
                        </p>
                    </div>

                    <div class="resume-right">
                        <p>
                            Lorem ipsum dolor sit amet, consectetur sadipscing elit, sed diam nonumy
                            eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
                            voluptua.
                        </p>

                        <p>
                            At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd
                            gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
                        </p>
                    </div>
                </section>
                <section class="benefits">
                    <h2>Benefícios</h2>

                    <div class="benefits-columns">
                        <ul>
                            <li>Excelente isolamento térmico</li>
                            <li>Redução de ruídos</li>
                            <li>Mais conforto interno</li>
                        </ul>

                        <ul>
                            <li>Leveza que facilita a instalação</li>
                            <li>Alta durabilidade</li>
                            <li>Economia de energia</li>
                        </ul>

                        <ul>
                            <li>Resistência a variações climáticas</li>
                            <li>Menor condensação de umidade</li>
                            <li>Melhor desempenho em ambientes industriais e comerciais</li>
                        </ul>
                    </div>
                </section>
            </section>
            <Details />
            <div className="container">
                <h2 className="t-center">Produto Aplicado</h2>
            </div>
            <Gallery />
            <section class="text-area">
                <div class="waves">
                    <svg viewBox="0 0 600 300" preserveAspectRatio="none">
                        <path d="M0,50 C150,10 300,90 450,40 L600,20 L600,0 L0,0 Z"/>
                        <path d="M0,90 C200,40 350,140 600,70 L600,40 L0,40 Z"/>
                        <path d="M0,140 C200,80 400,160 600,110 L600,80 L0,80 Z"/>
                        <path d="M0,190 C200,130 400,200 600,160 L600,130 L0,130 Z"/>
                    </svg>
                </div>

                <div class="container">
                    <div class="content">
                        <div class="left">
                            <h1>
                                Lorem ipsum dolor<br />
                                sit amet lore
                            </h1>

                            <p>
                                Lorem ipsum dolor sit amet, consectetur sadipscing elit, sed diam nonumy
                                eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
                                voluptua. At vero eos et accusam et justo duo dolores et ea rebum.
                            </p>

                            <p>
                                Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
                                Lorem ipsum dolor sit amet, consectetur sadipscing elit.
                            </p>
                        </div>

                        <div class="right">
                            <p>
                                Lorem ipsum dolor sit amet, consectetur sadipscing elit, sed diam nonumy
                                eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam
                                voluptua.
                            </p>

                            <p>
                                At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd
                                gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
                            </p>
                        </div>
                    </div>
                </div>
                <a href="#" class="whatsapp">
                    <i class="fa-brands fa-whatsapp"></i>
                    Orçamento Rápido Whats
                </a>
            </section>
            <section class="indicated">
                <div class="container grid grid-cols-2 gap-2">
                    <div class="text-container">
                        <h2>Para quem é o Painel Monolítico</h2>
                        <ul>
                            <li><span class="check">✔</span> Quem busca obras rápidas e eficientes</li>
                            <li><span class="check">✔</span> Construções que exigem conforto térmico</li>
                            <li><span class="check">✔</span> Projetos residenciais e comerciais</li>
                            <li><span class="check">✔</span> Indústrias que dependem de ambiente controlado</li>
                            <li><span class="check">✔</span> Arquitetos e engenheiros em busca de soluções inovadoras</li>
                            <li><span class="check">✔</span> Empresas que querem reduzir custos de operação</li>
                            <li><span class="check">✔</span> Obras em regiões quentes ou com grande variação térmica</li>
                        </ul>
                        <a href="https://wa.me/5511XXXXXXX" class="whatsapp-button" target="_blank">Orçamento Rápido Whats</a>
                    </div>
                    <div class="image-container">
                        <img src={ImageHero} alt="Painel Monolítico" />
                    </div>
                </div>
            </section>
            <Faq />
        </main>
        <Footer />
        </>
    )
}
export default ViewProduct