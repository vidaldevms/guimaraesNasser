import { Link } from "react-router-dom"

/*Styles*/
import './PainelMonolitico.css'

/*Components */
import HeaderInter from "../components/Header/HeaderInter"
import Footer from "../components/Footer/Footer"
import Gallery from "../components/Gallery/Gallery"
import Calculator from "../components/Calculator/Calculator"
import Process from "../components/Process/Process"

/* Assets */
import PainelMonoliticoImg from '../assets/painel-monolitico.png'
import ImageHero from '../assets/img-hero.png'
import Faq from "../components/Faq/Faq"
import Arrow from "../assets/arrow.png"
import WhatsIcon from "../assets/whatsapp.svg"
import IconMonolitico from "../assets/IconMonolitico.svg"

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
                    <div className="grid items-center grid-cols-1">
                        <h2 className="title-group">
                            Por que escolhor o <br />
                            <span>Painel Monolítico?</span>
                        </h2>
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
                    <div className="benefits-group">
                        <h2>
                            Benefícios
                        </h2>
                        <div className="grid gap-10 grid-cols-3 benefits-list-group">
                            <ul className="benefits-list">
                                <li>• Excelente isolamento térmico </li>
                                <li>• Redução de ruídos </li>
                                <li>• Mais conforto interno</li>
                            </ul>
                            <ul className="benefits-list">
                                <li>• Leveza que facilita a instalação </li>
                                <li>• Alta durabilidade </li>
                                <li>• Economia de energia</li>
                            </ul>
                            <ul className="benefits-list">
                                <li>• Resistência a variações climáticas </li>
                                <li>• Menor condensação de umidade </li>
                                <li>• Melhor desempenho em ambientes industriais e comerciais</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="container">
                    <div className="grid grid-cols-2 gap-8 comparative">
                        <div className="item">
                            <h2>Painel Monolítico</h2>
                            <div className="flex items-center gap-8">
                                <img src={IconMonolitico} alt="" />
                                <ul>
                                    <li><span></span>Obra até 30% mais rápida</li>
                                    <li><span></span>Menos mão de obra</li>
                                    <li><span></span>Isolamento térmico e acústico superiores</li>
                                    <li><span></span>Mínimo desperdício</li>
                                    <li><span></span>Execução limpa e controlada</li>
                                </ul>
                            </div>
                        </div>
                        <div className="vs">
                            <h3>VS</h3>
                        </div>
                        <div className="item">
                            <h2>Construção Convencional</h2>
                            <div className="flex items-center gap-8">
                                
                                <ul>
                                    <li><span></span>Maior tempo de execução</li>
                                    <li><span></span>Mais mão de obra</li>
                                    <li><span></span>Gasto elevado com climatização</li>
                                    <li><span></span>Estrutura mais pesada</li>
                                    <li><span></span>Mais resíduos e desperdícios</li>
                                </ul>
                                <img src={IconMonolitico} alt="" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <Process />
            <section className="aplication">
                <div className="container">
                    <h2 className="t-center">Produto Aplicado</h2>
                </div>
                <Gallery />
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
export default PainelMonolitico