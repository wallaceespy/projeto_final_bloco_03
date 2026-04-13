import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'
import Home from './components/pages/home/Home'
import ListarCategorias from './components/categoria/listacategoria/ListaCategoria'
import FormCategoria from './components/categoria/formcategoria/FormCategoria'
import DeletarCategoria from './components/categoria/deletarcategoria/DeletarCategoria'


function App() {
    return (
        <BrowserRouter>
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-grow flex flex-col h-full">
                    <Routes>
                        <Route path='/' element={<Home />} />
                        <Route path='/home' element={<Home />} />

                        {/* Categorias */}
                        <Route path='/categorias' element={<ListarCategorias />} />
                        <Route path='/cadastrarcategoria' element={<FormCategoria />} />
                        <Route path='/editarcategoria/:id' element={<FormCategoria />} />
                        <Route path='/deletarcategoria/:id' element={<DeletarCategoria />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </BrowserRouter>
    )
}

export default App