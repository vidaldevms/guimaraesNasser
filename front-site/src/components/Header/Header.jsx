import { Link } from 'react-router-dom'

//Assets
import  './Header.css'
import Logo from '../../assets/guimaraesnasser.png'
import Slider from '../../components/Slider/Slider'
import IconAniversario from '../../assets/60anos.svg'
import WhatsIcon from '../../assets/whatsapp.svg'
import Phone from '../../assets/phone.png'

function Header(){
    return(
        <header className="primary-background">
            <div className="container">
                <div className="contact flex items-center justify-end">
                    <Link to="tel:+559140082039" class="contact-link">
                        <div class="phone-icon">
                            <img src={Phone} alt="Ícone de telefone" />
                        </div>
                        <div class="contact-text">
                            <span>Entre em contato </span>
                            <span>(91)4008-2039</span>
                        </div>
                    </Link>

                    <Link to="https://wa.me/your-number" class="whatsapp-button">
                        <span className="whatsapp-icon"><img src={WhatsIcon} alt="" /></span> Orçamento Rápido Whats
                    </Link>
                </div>
            </div>
            <div className="container">
                <div className="items-center flex jc-space-between">
                    <div className="logo flex items-center">
                        <Link to="/"><img src={Logo} alt="Guimarães Nasser" /></Link>
                        <span><img src={IconAniversario} alt="" /></span>
                    </div>

                    <nav>
                        <ul className="flex">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/quemsomos">Quem Somos</Link></li>
                            <li><Link to="/painelmonolitico">Painel Monolítico</Link></li>
                            <li>
                                <Link to="/solucoesemeps">Soluções em EPS</Link>
                            </li>
                            <li><Link to="/refrigeracaoindustrial">Refrigeração Industrial</Link></li>
                            <li><Link to="/blog">Blog</Link></li>
                            <li><Link to="/contato">Contato</Link></li>
                        </ul>
                    </nav>
                </div>
            </div>

           <Slider />
        </header>
    )
}
export default Header