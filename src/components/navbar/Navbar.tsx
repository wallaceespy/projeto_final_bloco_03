import { Link } from "react-router-dom";
import { MagnifyingGlass, ShoppingCart, User } from "@phosphor-icons/react";
import { useState } from "react";
import ModalProduto from "../produtos/modalproduto/ModalProduto";

function Navbar() {
    const [busca, setBusca] = useState('');

    return (
        <>
            <div className='w-full flex justify-center py-4 bg-indigo-900 text-white shadow-lg'>
                <div className="container flex justify-between items-center gap-4 text-lg mx-8">

                    <Link to='/home' className="text-2xl font-bold flex items-center gap-2 whitespace-nowrap">
                        💊 FarmaDev
                    </Link>

                    <div className="flex items-center bg-white rounded overflow-hidden w-full max-w-xl">
                        <input
                            type="text"
                            placeholder="Pesquisar medicamentos..."
                            value={busca}
                            onChange={(e) => setBusca(e.target.value)}
                            className="w-full px-4 py-2 text-indigo-900 outline-none text-sm"
                        />
                        <button className="bg-indigo-500 hover:bg-indigo-600 px-4 py-2 text-white">
                            <MagnifyingGlass size={18} />
                        </button>
                    </div>

                    <div className='flex items-center gap-4 whitespace-nowrap'>
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadastrarcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <Link to='/produtos' className='hover:underline'>Produtos</Link>
                        <ModalProduto />
                        <Link to='/perfil' className='hover:underline flex items-center gap-1'>
                            <User size={16} />
                            Perfil
                        </Link>
                        <Link to='/carrinho' className='hover:underline'>
                            <ShoppingCart size={20} />
                        </Link>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Navbar