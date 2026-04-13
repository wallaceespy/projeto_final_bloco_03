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

                    <div className="flex flex-col gap-4 items-center justify-center py-4 text-center order-last md:order-first">
                        <h2 className='text-3xl md:text-5xl font-bold text-black'>
                            Bem Vindo à FarmaDev! 💊
                        </h2>
                        <p className='text-base md:text-xl text-black'>
                            Sua saúde em primeiro lugar. Encontre os melhores medicamentos e produtos farmacêuticos!
                        </p>

                        <Link
                            to='/categorias'
                            className='rounded-lg text-white bg-indigo-900 py-3 px-10 text-xl font-bold hover:bg-indigo-700 transition-all shadow-lg hover:scale-105 active:scale-95 text-center w-3xs'
                        >
                            Ver Categorias
                        </Link>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Home