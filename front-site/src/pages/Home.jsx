import React from "react"
import { Link } from "react-router-dom"

import ReactPlayer from 'react-player'


import Footer from "../components/Footer/Footer"
import Header from "../components/Header/Header"
import CardProduct from "../components/CardProduct/Card"

import ImgCatalog from "../assets/catalogo.png"
import ImgHero from "../assets/img-hero.png"
import Arrow from '../assets/arrow.png'

function Home(){
    return(
        <>
            <Header />
            <div id="presentation" className="presentation">
                <div className="container">
                    <div className="grid gap-2 lg:grid-cols-2 items-center">

                        <div className="text">
                            <h2 className="title-primary mb-20">Desempenho e <br />Tecnologia em <br /><span className="primary-color">Construção Moderna</span></h2>
                            <p className="sub-title mb-20">Uma solução construtiva moderna, sustentável e com excelente desempenho térmico e estrutural. <span className="grey-color f-strong">Veja no vídeo como funciona na prática.</span></p>
                            <Link to="https://wa.me/your-number" className="btn-2">
                                <span>Saiba mais</span>
                                <img src={Arrow} alt="" />
                            </Link>
                        </div>

                        <div className="video-box">                            

                            <ReactPlayer 
                                src='https://www.youtube.com/watch?v=qLOwB26KF2M' 
                                controls="false" 
                                width="820px" 
                                height="547px"
                                style={{
                                  
                                }}
                            />
                   
                        </div>
                    </div>
                </div>
            </div>

            <div className="products">
                <div className="container flex items-center">
                    <h2 className="title-primary leading-none ">Nossos <span className="primary-color d-block">Produtos</span></h2>
                    <p className="sub-title">Seleção das soluções mais utilizadas por quem precisa de <span className="d-block f-strong">eficiência, resistência e ótimo custo-benefício.</span></p>
                </div>
                <div className="list-product grid gap-4 lg:grid-cols-4 items-center">
                    <CardProduct />
                    <CardProduct />
                    <CardProduct />
                    <CardProduct />
                </div>
                <div className="container flex items-center">
                    <Link to="https://wa.me/your-number" className="btn-2">
                        <span>Ver todos os produtos</span>
                        <img src={Arrow} alt="" />
                    </Link>
                </div>
            </div>
            <div className="catalog">
                <div className="container">
                    <div className="grid gap-4 lg:grid-cols-4 items-center">

                        <div className="text col-start-1 col-end-2">
                            <h2 className="title-primary white-color mb-20">Conheça Nosso Catálogo</h2>
                            <p className="sub-title white-color mb-20">
                                Acesse todos os produtos, especificações técnicas e aplicações. Ideal para engenheiros, arquitetos e gestores que buscam informações rápidas e confiáveis.
                            </p>
                            <Link to="https://wa.me/your-number" className="btn-1">
                                <span className="mr-40">Baixar Catálogo</span>
                                <img src={Arrow} alt="" />                                
                            </Link>
                        </div>
{/* 
                        <div className="img-catalog col-start-3 col-end-6">
                            <img src={ImgCatalog}  />       
                        </div> */}
                    </div>
                </div>
            </div>
            <div className="tec-eps">
                <div className="container">
                    <div className="text-box">
                        <h2 className="title-primary mb-20">Tecnologia em EPS que transforma projetos em resultados.</h2>
                        <Link to="https://wa.me/your-number" className="btn-2">
                            <span className="mr-40">Ver todos os produtos</span>
                            <img src={Arrow} alt="" />                                
                        </Link>
                    </div>                    
                </div>
            </div>

            <section className="hero">
                <div className="container">
                    <div className="grid items-center grid-cols-2 gap-8">
                        <h2 className="title-group">
                            Tradição, inovação <br />
                            e <span>confiabilidade</span>
                        </h2>
                        <div className="box-rating flex gap-8">                            
                            <div className="flex rating items-center">
                                <h2>4.80</h2>

                                <div className="stars-group">
                                    <div className="stars">★★★★★</div>
                                    <span>2,000 reviews</span>
                                </div>
                            </div>

                            <p>As avaliações mostram a qualidade dos nossos produtos e o compromisso em entregar sempre os melhores resultados.</p>
                        </div>
                    </div>
                    <div className="grid gap-8 lg:grid-cols-2 items-center">
                        <div className="img-box">
                            <div className="hero-image">
                                <img src={ImgHero} alt="" />
                            </div>    
                        </div>             
                        <div className="hero-content">
                            <p>
                                Somos referência na fabricação de soluções em EPS para construção civil, 
                                refrigeração industrial e isolamento térmico. Atuamos com processos 
                                modernos, matéria-prima de alta qualidade e compromisso total com o 
                                desempenho dos nossos produtos. 
                            </p>
                            <h3>Mais do que entregar soluções, entregamos confiança para o seu projeto.</h3>

                            <Link to="https://wa.me/your-number" className="btn-2">
                                <span className="mr-40">Saiba mais</span>
                                <img src={Arrow} alt="" />                                
                            </Link>
                        </div>
                    </div>
                </div>
               
                <div className="flex gap-30 items-center justify-center metrics">
                    <div className="metric">
                        <h3>+30</h3>
                        <span>anos de experiência</span>
                    </div>

                    <div className="metric">
                        <h3>+2 mil</h3>
                        <span>clientes atendidos</span>
                    </div>

                    <div className="metric">
                        <h3>+10 mil</h3>
                        <span>projetos entregues</span>
                    </div>

                    <div className="metric">
                        <h3>+10 m</h3>
                        <span>de m² em EPS produzidos</span>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}
export default Home