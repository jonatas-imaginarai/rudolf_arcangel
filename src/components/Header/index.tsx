import { Link } from "react-router-dom";
/* import logoImg from '../../assets/react.svg'
import BorderAvatar from "../shadcn-space/avatar/avatar-04"; */

export const Header = () => {
    return (
        <div className="absolute top-0 w-full">

            {/* GRID BACKGROUND */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(#00000010_1px,transparent_1px),linear-gradient(90deg,#00000010_1px,transparent_1px)] bg-[size:32px_32px]" />

            <nav className="relative z-10 flex items-center justify-between px-10 py-5 border-b-4 border-s-4 border-e-4 border-black bg-white mx-16 rounded-b-md">

                <div className="flex gap-6 font-medium">
                    <Link smooth to="/#produtos">Productos</Link>
                    <Link to='/categorias'>Categorias</Link>
                </div>

                <Link to='/'>
                    <div id='logoImg' className="absolute left-1/2 -translate-x-1/2 text-xl font-black self-center transition">
                        Rudolf
                    </div>
                </Link>

                <div className="flex items-center gap-4">
                    <Link to='/register' className="font-medium border-2 py-2 px-4 shadow-[4px_4px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition rounded-md">
                        Cadastrar
                    </Link>

                    
                    <Link to='/login' className="bg-yellow-400 border-4 border-black px-4 py-2 font-bold shadow-[4px_4px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition cursor-pointer rounded-md">
                        Log In
                    </Link>
                </div>

            </nav>
        </div>
    )
}