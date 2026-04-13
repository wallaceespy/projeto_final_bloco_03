import { Link } from "react-router-dom"

function Home() {
    return (
        <>
            <div className="bg-cyan-100 flex justify-center flex-grow flex-1 h-full min-h-full">
                <div className='container grid grid-cols-1 md:grid-cols-2 text-white'>

                    <div className="flex justify-center pb-4 md:pb-0 order-first md:order-last">
                        <img
                            src="https://ik.imagekit.io/c4fhh6eoy/homefarmacia.webp"
                            alt="Imagem Página Home"
                            className='w-1/2 md:w-2/3'
                        />
                    </div>

                    <div className="flex flex-col gap-4 items-center justify-center py-4 text-center md:text-left order-last md:order-first">
                        <h2 className='text-3xl md:text-5xl font-bold text-black'>
                            Bem Vindo à FarmaDev! 💊
                        </h2>
                        <p className='text-base md:text-xl text-black'>
                            Sua saúde em primeiro lugar. Encontre os melhores medicamentos e produtos farmacêuticos!
                        </p>

                        <div className="flex justify-around gap-4">
                            <Link
                                to='/categorias'
                                className='rounded text-white bg-indigo-900 py-2 px-4 hover:bg-indigo-700 transition-colors'
                            >
                                Ver Categorias
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home