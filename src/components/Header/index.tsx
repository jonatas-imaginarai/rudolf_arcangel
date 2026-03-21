import { Link } from "react-router-dom";
import imgCart from '../../assets/icon/cart.webp'
/* import logoImg from '../../assets/react.svg'
import BorderAvatar from "../shadcn-space/avatar/avatar-04"; */

export const Header = () => {
    return (
        <div className="absolute top-0 w-full">

            {/* GRID BACKGROUND */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(#00000010_1px,transparent_1px),linear-gradient(90deg,#00000010_1px,transparent_1px)] bg-[size:32px_32px]" />

            <nav className="relative z-10 flex items-center justify-between px-10 py-5 border-b-4 border-s-4 border-e-4 border-black bg-white mx-16 rounded-b-md">

                <div className="flex gap-6 font-medium">
                    <a href="#produtos" className='hover:text-yellow-400 active:text-yellow-200'>Productos</a>
                    <Link to='/categorias' className='hover:text-yellow-400 active:text-yellow-200'>Categorias</Link>
                </div>

                <Link to='/'>
                    <div id='logoImg' className="absolute left-1/2 -translate-x-1/2 text-xl font-black text-stone-700 self-center hover:text-yellow-400 active:text-yellow-200 transition">
                        Rudolf
                    </div>
                </Link>

                <div className="flex items-center gap-4">
                    <Link to='/register' className="font-medium border-2 py-2 px-4 shadow-[4px_4px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none hover:bg-yellow-200 active:bg-yellow-100 transition rounded-md">
                        Cadastrar
                    </Link>

                    
                    <Link to='/login' className="bg-yellow-400 border-4 border-black px-4 py-2 font-bold shadow-[4px_4px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition cursor-pointer active:bg-yellow-100 rounded-md">
                        Log In
                    </Link>

                    <button className='cursor-pointer border-4 rounded-full p-2 border-black shadow-[4px_4px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none hover:bg-yellow-200 active:bg-yellow-100 transition'>
                        <img
                            src={imgCart}
                            alt="Carrito Mercado Rudolf"
                            className='w-10 h-10'
                        />
                    </button>
                </div>

            </nav>
        </div>
    )
}