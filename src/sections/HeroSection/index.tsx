import { Link } from 'react-router'
import { Categories } from '../../components/Categories'


export const HeroSection: React.FC = () => {
    return (
        <section className="w-full bg-[#f7f4ef] absolute overflow-hidden pb-12">

            {/* GRID BACKGROUND */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(#00000010_1px,transparent_1px),linear-gradient(90deg,#00000010_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* HERO CONTENT */}
            <div className="flex flex-col relative z-10 text-center mt-32 px-6">

                <p className="font-semibold text-gray-700">
                    Mercado Agroecológico
                </p>

                <h1 className="text-7xl md:text-8xl font-black text-stone-800 mt-2">
                    Rudolf
                </h1>

                <p className="max-w-xl mx-auto mt-6 text-gray-700">
                    Comunidad Waldorf Escuela Arcangel Gabriel
                </p>

                <Link to='/product' className="mt-8 max-w-1/5 self-center bg-yellow-400 border-4 border-black px-6 py-3 rounded-md text-lg font-bold shadow-[6px_6px_0px_black] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none active:bg-yellow-100 transition cursor-pointer">
                Ver Productos →
                </Link>

            </div>

            <Categories />

            

        </section>
    );
};