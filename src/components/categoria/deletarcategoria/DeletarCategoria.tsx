import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { buscar, deletar } from '../../../service/Service'

function DeletarCategoria() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const [categoria, setCategoria] = useState<Categoria>({ id: 0, tipo: '' })

    async function buscarCategoriaById(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (id) buscarCategoriaById(id)
    }, [id])

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`)
            alert('Categoria deletada com sucesso!')
            navigate('/categorias')
        } catch (error) {
            alert('Erro ao deletar categoria!')
        }
    }

    return (
        <div className='container mx-auto flex flex-col items-center my-4'>
            <h1 className='text-3xl my-4'>Deletar Categoria</h1>
            <p className='text-xl'>Tem certeza que deseja deletar a categoria <b>{categoria.tipo}</b>?</p>
            <div className='flex gap-4 mt-4'>
                <button
                    onClick={() => navigate('/categorias')}
                    className='bg-slate-400 text-white rounded py-2 px-4 hover:bg-slate-600'>
                    Cancelar
                </button>
                <button
                    onClick={deletarCategoria}
                    className='bg-red-500 text-white rounded py-2 px-4 hover:bg-red-700'>
                    Deletar
                </button>
            </div>
        </div>
    )
}

export default DeletarCategoria