import React from 'react'
import { Link } from 'react-router-dom'
import ViewProduct from '../../pages/ViewProduct'

import './Card.css'
import ImgCard from '../../assets/produto1.png'
import Wave from '../../assets/wave2.png'
import Arrow from '../../assets/arrow.png'

function CardProduct (){
    return(
        <div className="card bg-white p-4">
            <div>
                <div className="title-area flex items-center">
                    <h2 className='font-semibold mb-20'>Painel Monolítico Estrutural</h2>
                    <span><img src={Wave} alt="" /></span>
                </div>
                <p className='text-xs mt-1 mb-20'>
                    Sistema construtivo completo que une leveza, resistência e excelente desempenho térmico, ideal para obras rápidas, econômicas e duráveis.
                </p>
            </div>
            <img src={ImgCard} className='img-product rounded-md rounded-b-none' />

            <Link to="/ViewProduct" className="justify-between btn-card">
                <span className="mr-40">Saiba mais</span>
                <img src={Arrow} alt="" />                                
            </Link>
        </div>
    )
}
export default CardProduct