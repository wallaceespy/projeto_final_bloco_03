import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'
import { buscar, cadastrar, atualizar } from '../../../service/Service'

function FormCategoria() {
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()
    const isEdicao = id !== undefined

    const [categoria, setCategoria] = useState<Categoria>({ id: 0, tipo: '' })

    async function buscarCategoriaById(id: string) {
        await buscar(`/categorias/${id}`, setCategoria)
    }

    useEffect(() => {
        if (isEdicao) buscarCategoriaById(id)
    }, [id])

    async function salvarCategoria(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        try {
            if (isEdicao) {
                await atualizar('/categorias', categoria, setCategoria)
                alert('Categoria atualizada com sucesso!')
            } else {
                await cadastrar('/categorias', categoria, setCategoria)
                alert('Categoria cadastrada com sucesso!')
            }
            navigate('/categorias')
        } catch (error) {
            alert('Erro ao salvar categoria!')
        }
    }

    return (
        <div className='flex justify-center w-full my-4'>
            <div className='flex flex-col items-center w-full'>
                <h1 className='text-3xl text-center my-8'>
                    {isEdicao ? 'Editar Categoria' : 'Cadastrar Categoria'}
                </h1>
                <form className='flex flex-col gap-4 w-1/3' onSubmit={salvarCategoria}>
                    <div className='flex flex-col gap-2'>
                        <label htmlFor='tipo'>Tipo da Categoria</label>
                        <input
                            id='tipo'
                            type='text'
                            placeholder='Digite o tipo da categoria'
                            className='border-2 border-purple-700 rounded p-2'
                            value={categoria.tipo}
                            onChange={(e) => setCategoria({ ...categoria, tipo: e.target.value })}
                        />
                    </div>
                    <button
                        type='submit'
                        className='bg-slate-800 text-white rounded py-2 hover:bg-slate-600 w-full'>
                        {isEdicao ? 'Atualizar' : 'Cadastrar'}
                    </button>
                </form>
            </div>
        </div>
    )
}

export default FormCategoria