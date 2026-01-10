import './Calculator.css'


function Calculator(){
    return(
        <section className="calculator">
            <div className="container">
                <div className="grid grid-cols-2 gap-8 items-center ">
                    <div className="text-box">
                        <h2><span>Economia real</span><br /> ao longo do tempo</h2>
                        <p>Mesmo com investimento inicial maior, o Painel Monolítico reduz custos com climatização, mão de obra, prazos e retrabalhos. A economia contínua compensa rapidamente o valor investido.</p>
                    </div>
                    <div className="calculator-container">
                        
                        <form class="w-full max-w-lg">

                            <div class="flex flex-wrap -mx-3 mb-2">

                                <div class="select-form relative">
                                    <select class="block appearance-none w-full bg-white border border-gray-400 hover:border-gray-500 px-4 py-2 pr-8 rounded shadow leading-tight focus:outline-none focus:shadow-outline">
                                        <option>Selecionar o Painel</option>

                                    </select>
                                    <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                        <svg class="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-wrap -mx-3 mb-6">
                                <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white" id="grid-first-name" type="text" placeholder="Custo Saco Cimento 50kg (R$)" />     
                                </div>
                                <div class="w-full md:w-1/2 px-3">
                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-last-name" type="text" placeholder="Custo m³ Areia(R$)" />
                                </div>
                            </div>
                            <div class="flex flex-wrap -mx-3 mb-6">
                                <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white" id="grid-first-name" type="text" placeholder="Custo m² Painel (R$)" />     
                                </div>
                                <div class="w-full md:w-1/2 px-3">
                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-last-name" type="text" placeholder="Custo m² Acessórios (R$)" />
                                </div>
                            </div>
                            <div class="flex flex-wrap -mx-3 mb-6">
                                <div class="w-full md:w-1/2 px-3 mb-6 md:mb-0">
                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white" id="grid-first-name" type="text" placeholder="Custo m² da Mão de Obra" />     
                                </div>
                                <div class="w-full md:w-1/2 px-3">
                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-last-name" type="text" placeholder="Quant. Linear de Parede em metros" />
                                </div>
                            </div>
                            <div class="flex flex-wrap -mx-3">
                                <div class="w-full px-3">

                                    <input class="appearance-none block w-full bg-gray-200 text-gray-700 border border-gray-200 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white focus:border-gray-500" id="grid-password" type="text" placeholder="Altura do pé direito em metros" />
                            
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <button>Calcular</button>
                            </div>

                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Calculator