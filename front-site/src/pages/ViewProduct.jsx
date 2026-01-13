import HeaderInter from "../components/Header/HeaderInter"
import Footer from "../components/Footer/Footer"
import { Link } from "react-router-dom"

import './PainelMonolitico.css'
import './ViewProduct.css'

import TelhaEps from '../assets/telhaeps.png'
import Gallery from "../components/Gallery/Gallery"
import ImageHero from '../assets/img-hero.png'
import Faq from "../components/Faq/Faq"
import Details from "../components/Details/Details"
import WhatsIcon from "../assets/whatsapp.svg"
import IconMonolitico from "../assets/IconMonolitico.svg"

function ViewProduct(){
    return(
        <>
        <HeaderInter />
        <main className="secundary-pages">
            
            <section className="panel-info">
                <div className="container grid grid-cols-2">
                    <div className="panel-content">
                        <h2>EPS Telha Metálica</h2>
                        <p>
                            O encontro perfeito de inovação + economia + eficiência. O EPS (Poliestireno Expandido) é um material versátil e sustentável que, quando utilizado como núcleo em telhas metálicas, oferece uma solução superior para isolamento térmico e acústico.
                        </p>
                        <div className="buttons">
                            <Link to="https://wa.me/your-number" class="whatsapp-button">
                                <span className="whatsapp-icon"><img src={WhatsIcon} alt="" /></span> Orçamento Rápido Whats
                            </Link>
                        </div>
                    </div>
                    <div className="panel-image">
                        <img src={TelhaEps} alt="Painel Monolítico" />
                    </div>
                </div>
            </section>
            <Gallery />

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
            <Details />
            <div className="container">
                <h2 className="t-center">Produto Aplicado</h2>
            </div>
            <Gallery />
            <section className="text-area">

                <div className="container">
                    <div className="content">
                        <div className="left">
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

                        <div className="right">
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

            </section>
            <section className="indicated">
                <div className="container grid grid-cols-2 gap-2">
                    <div className="text-container">
                        <h2>Para quem é o Painel Monolítico</h2>
                        <ul>
                            <li><span className="check">✔</span> Quem busca obras rápidas e eficientes</li>
                            <li><span className="check">✔</span> Construções que exigem conforto térmico</li>
                            <li><span className="check">✔</span> Projetos residenciais e comerciais</li>
                            <li><span className="check">✔</span> Indústrias que dependem de ambiente controlado</li>
                            <li><span className="check">✔</span> Arquitetos e engenheiros em busca de soluções inovadoras</li>
                            <li><span className="check">✔</span> Empresas que querem reduzir custos de operação</li>
                            <li><span className="check">✔</span> Obras em regiões quentes ou com grande variação térmica</li>
                        </ul>
                        <a href="https://wa.me/5511XXXXXXX" className="whatsapp-button" target="_blank">Orçamento Rápido Whats</a>
                    </div>
                    <div className="image-container">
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