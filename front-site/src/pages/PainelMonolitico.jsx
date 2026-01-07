import { Link } from "react-router-dom"
import HeaderInter from "../components/Header/HeaderInter"
import Footer from "../components/Footer/Footer"

import './PainelMonolitico.css'

import PainelMonoliticoImg from '../assets/painel-monolitico.png'
import Gallery from "../components/Gallery/Gallery"
import Calculator from "../components/Calculator/Calculator"
import Process from "../components/Process/Process"
import ImageHero from '../assets/img-hero.png'
import Faq from "../components/Faq/Faq"
import Arrow from "../assets/arrow.png"
import WhatsIcon from "../assets/whatsapp.svg"

function PainelMonolitico(){
    return(
        <>
        <HeaderInter />
        <main className="secundary-pages">
            
            <section className="panel-info">
                <div className="container flex items-center">
                    <div className="panel-content">
                        <div className="panel-group flex flex-col">
                            <h2>O que é o <span>Painel Monolítico?</span></h2>
                            <p>
                                O Painel Monolítico é um sistema construtivo formado por um núcleo de EPS revestido com armaduras metálicas, 
                                que após a aplicação da projeção de concreto cria uma estrutura única, resistente e leve.
                            </p>
                            
                            <Link to="https://wa.me/your-number" class="whatsapp-button">
                                <span className="whatsapp-icon"><img src={WhatsIcon} alt="" /></span> Orçamento Rápido Whats
                            </Link>
                        </div>
                        <div className="buttons">
                            
                            <Link to="https://wa.me/your-number" className="btn-2">
                                <span className="mr-40">Baixar Catálogo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                            <Link to="https://wa.me/your-number" className="btn-2">
                                <span>Conheça o passo a passo</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>
                    </div>
                    <div class="panel-image">
                        <img src={PainelMonoliticoImg} alt="Painel Monolítico" />
                    </div>
                </div>
            </section>
            <Gallery />
            <Calculator />

            <section className="hero">
                <div className="container">
                    <div className="grid items-center grid-cols-2 gap-8">
                        <h2 className="title-group">
                            Por que escolhor o <br />
                            <span>Painel Monolítico?</span>
                        </h2>
                        <div className="hero-content">
                            <p>
                                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, 
                                sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. 
                                At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata 
                                sanctus est Lorem ipsum dolor
                            </p>                            

                        </div>
                    </div>
                    <div className="grid gap-8 lg:grid-cols-2 items-center">
    
                        <div className="hero-content">
                            <p>
                                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, 
                                sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. 
                                At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata 
                                sanctus est Lorem ipsum dolor
                            </p>                            

                        </div>
                    </div>
                </div>
               
                <div className="flex gap-30 items-center justify-center metrics">
                    <div className="metric">
                        <h3>+30%</h3>
                        <span>de redução no tempo de obra</span>
                    </div>

                    <div className="metric">
                        <h3>+50%</h3>
                        <span>de economia em climatização</span>
                    </div>

                    <div className="metric">
                        <h3>90%</h3>
                        <span>menos desperdício de material</span>
                    </div>

                    <div className="metric">
                        <h3>100%</h3>
                        <span>de satisfação do cliente</span>
                    </div>
                </div>

                <div className="container">
                    <h2 className="title-group">
                        Benefícios
                    </h2>
                </div>
            </section>
            <Process />
            <div className="container">
                <h2 className="t-center">Produto Aplicado</h2>
            </div>
            <Gallery />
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
export default PainelMonolitico