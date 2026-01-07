import { Link } from 'react-router-dom'

//Assets
import Logo from '../../assets/guimaraesnasser.png'
import './Footer.css'
import InstagramIcon from '../../assets/InstagramIcon.svg'
import YoutubeIcon from '../../assets/YoutubeIcon.svg'
import LinkedinIcon from '../../assets/LinkedinIcon.svg'
import FacebookIcon from '../../assets/FacebookIcon.svg'
import WhatsIcon from '../../assets/whatsapp.svg'
import Phone from '../../assets/phone.png'
import IconMail from '../../assets/mail.png'
import Gesto from '../../assets/Gesto.png'

function Footer(){
    return(
           <footer className="footer">
                <div className="container">
                    <div className="footer-row grid grid-cols-5 gap-4">
                        <address className="footer-col">
                            <Link className="logo"><img src={Logo} alt="" /></Link>
                            <p>
                                Rod. Arthur Bernardes 5925 km 15 Tapanã, Belém - PA | CEP: 66825-000
                            </p>
                        </address>

                        <div className="footer-col">
                            <h3>Institucional</h3>
                            <ul>
                                <li><Link to="/">Home</Link></li>
                                <li><Link to="/">Quem somos</Link></li>
                                <li><Link to="/painelmonolitico">Painel Monolítico</Link></li>
                                <li><Link to="/">Soluções em EPS</Link></li>
                                <li><Link to="/">Refrigeração Industrial</Link></li>
                                <li><Link to="/">Blog</Link></li>
                                <li><Link to="/">Contato</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h3>Produtos</h3>
                            <ul>
                                <li><Link to="/">Painel Monolítico</Link></li>
                                <li><Link to="/">Estrutural EPS Núcleo de Colchão</Link></li>
                                <li><Link to="/">EPS Telha Metálica Isolamento</Link></li>
                                <li><Link to="/">Térmico de Paredes</Link></li>
                                <li><Link to="/">Lajes Bidirecionais</Link></li>
                                <li><Link to="/">Lajes Unidirecionais</Link></li>
                            </ul>
                        </div>

                        <div className="footer-col">
                            <h3>Redes sociais</h3>
                            <div className="social-icons">
                                <Link href="#"><img src={InstagramIcon} alt="" /></Link>
                                <Link href="#"><img src={YoutubeIcon} alt="" /></Link>
                                <Link href="#"><img src={LinkedinIcon} alt="" /></Link>
                                <Link href="#"><img src={FacebookIcon} alt="" /></Link>
                            </div>
                        </div>

                        <div className="footer-col">

                            <div className="contact">
                                <Link to="tel:+559140082039" class="contact-link">
                                    <div class="phone-icon">
                                        <img src={Phone} alt="Ícone de telefone" />
                                    </div>
                                    <div class="contact-text">
                                        <span>Entre em contato </span>
                                        <span>(91)4008-2039</span>
                                    </div>
                                </Link>
                                <Link className="mail flex items-center">
                                    <img src={IconMail} alt="" />
                                    contato@guimaraesnasser.com.br
                                </Link>

                            </div>

                            <Link to="https://wa.me/your-number" class="whatsapp-button">
                                <span className="whatsapp-icon"><img src={WhatsIcon} alt="" /></span> Orçamento Rápido Whats
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="container">
                    <div className="copy-group flex justify-between">
                        <div className="copy">
                            © 2026 Guimarães Nasser. Todos os direitos reservados.
                        </div>
                        <Link>
                            <img src={Gesto} alt="" />
                        </Link>
                    </div>
                </div>
            </footer>
       
    )
}
export default Footer