import './Details.css'

import IcoTermico from '../../assets/isolamentotermico.png'
import IcoAcustico from '../../assets/isolamentoacustico.png'
import IcoResisFogo from '../../assets/resistenciaaofogo.png'
import IcoCusto from '../../assets/custobeneficio.png'
import IcoLeveza from '../../assets/leveza.png'
import IcoManuseio from '../../assets/facilidadedemanuseio.png'

function Details(){
    return(
        <main className="container">
            <section class="features">
                <div class="feature">
                    <div class="icon"><img src={IcoTermico} alt="" /></div>
                    <span>Isolamento<br />Térmico</span>
                </div>

                <div class="feature">
                    <div class="icon"><img src={IcoAcustico} alt="" /></div>
                    <span>Isolamento<br />Acústico</span>
                </div>

                <div class="feature">
                    <div class="icon"><img src={IcoResisFogo} alt="" /></div>
                    <span>Resistência<br />ao Fogo</span>
                </div>

                <div class="feature">
                    <div class="icon"><img src={IcoCusto} alt="" /></div>
                    <span>Custo<br />Benefício</span>
                </div>

                <div class="feature">
                    <div class="icon"><img src={IcoLeveza} alt="" /></div>
                    <span>Leveza</span>
                </div>

                <div class="feature">
                    <div class="icon"><img src={IcoManuseio} alt="" /></div>
                    <span>Facilidade de<br />Manuseio</span>
                </div>
            </section>

            <section class="technical">
                <h2>Detalhes Técnicos</h2>

                <table>
                    <tbody>
                        <tr>
                            <th>Material externo</th>
                            <td>Aço galvanizado, galvalume ou pré-pintado</td>
                        </tr>
                        <tr>
                            <th>Núcleo isolante</th>
                            <td>EPS de alta densidade</td>
                        </tr>
                        <tr>
                            <th>Densidade do EPS</th>
                            <td>Entre 10 a 25 kg/m³ (dependendo da aplicação)</td>
                        </tr>
                        <tr>
                            <th>Espessuras disponíveis</th>
                            <td>30 mm, 50 mm, 80 mm e 100 mm</td>
                        </tr>
                        <tr>
                            <th>Peso aproximado</th>
                            <td>Muito leve, reduz carga estrutural</td>
                        </tr>
                        <tr>
                            <th>Condutividade térmica</th>
                            <td>Baixa condutividade para maior isolamento</td>
                        </tr>
                    </tbody>
                </table>
            </section>
        </main>
    )
}
export default Details