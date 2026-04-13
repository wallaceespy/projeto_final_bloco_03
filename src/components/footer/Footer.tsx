import { LinkedinLogo, InstagramLogo, GithubLogo } from "@phosphor-icons/react"

function Footer() {

    let data = new Date().getFullYear()

    return (
        <>
            <div className="flex justify-center bg-indigo-900 text-white">
                <div className="container flex flex-col items-center py-4 gap-2">
                    <p className="text-xl font-bold">
                        💊 FarmaDev | Copyright: {data}
                    </p>
                    <p className="text-lg">Acesse nossas redes sociais</p>
                    <div className="flex gap-4">
                        <LinkedinLogo size={48} weight='bold' className="hover:text-indigo-300 cursor-pointer transition-colors" />
                        <InstagramLogo size={48} weight='bold' className="hover:text-indigo-300 cursor-pointer transition-colors" />
                        <GithubLogo size={48} weight='bold' className="hover:text-indigo-300 cursor-pointer transition-colors" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Footer