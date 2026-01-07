import { BrowserRouter as Router, Route, Routes} from 'react-router-dom'

//Pages
import Home from './pages/Home'
import QuemSomos from './pages/QuemSomos'
import PainelMonolitico from './pages/PainelMonolitico'
import SolucoesEps from './pages/SolucoesEps'
import RefriIndustrial from './pages/RefrigeracaoIndustrial'
import Blog from './pages/Blog'
import Contato from './pages/Contato'
import ViewProduct from './pages/ViewProduct'

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/quemsomos" element={<QuemSomos />}></Route>
        <Route path="/painelmonolitico" element={<PainelMonolitico />}></Route>
        <Route path="/solucoesemeps" element={<SolucoesEps />}></Route>
        <Route path="/refrigeracaoindustrial" element={<RefriIndustrial />}></Route>
        <Route path="/blog" element={<Blog />}></Route>
        <Route path="/contato" element={<Contato />}></Route>
        <Route path="/viewproduct" element={<ViewProduct />}></Route>
      </Routes>
    </Router>
  )
}

export default App
