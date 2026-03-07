import { Link } from "react-router-dom";

type Product = {
    id: number;
    image: string;
};

const products: Product[] = [
    { id: 1, image: "/products/p1.png" },
    { id: 2, image: "/products/p2.png" },
    { id: 3, image: "/products/p3.png" },
    { id: 4, image: "/products/p4.png" },
    { id: 5, image: "/products/p5.png" },
];

export const HeroSection: React.FC = () => {
    return (
        <section className="w-full min-h-screen bg-[#f7f4ef] absolute overflow-hidden">

            {/* GRID BACKGROUND */}
            <div className="absolute inset-0 opacity-40 bg-[linear-gradient(#00000010_1px,transparent_1px),linear-gradient(90deg,#00000010_1px,transparent_1px)] bg-[size:32px_32px]" />

            {/* HERO CONTENT */}
            <div className="flex flex-col relative z-10 text-center mt-32 px-6">

                <p className="font-semibold text-gray-700">
                    Mercado Agroecológico
                </p>

                <h1 className="text-7xl md:text-8xl font-black text-[#3b1e1e] mt-2">
                    Rudolf
                </h1>

                <p className="max-w-xl mx-auto mt-6 text-gray-700">
                    Comunidad Waldorf Escuela Arcangel Gabriel
                </p>

                {/* <Link to='' className>
                </Link> */}
                <Link id='productos' to='/#logoImg' className="mt-8 max-w-1/5 self-center bg-yellow-400 border-4 border-black px-6 py-3 rounded-md text-lg font-bold shadow-[6px_6px_0px_black] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none transition cursor-pointer">
                Ver Productos →
                </Link>

            </div>

            {/* PRODUCT CIRCLES */}
            <div className="relative z-10 flex justify-center items-end gap-10 mt-24 pb-16">

                {products.map((product, index) => {

                    const isCenter = index === 2;

                    return (
                        <div
                            key={product.id}
                            className={`
              rounded-full border-4 border-black flex items-center justify-center
              bg-white
              ${isCenter ? "w-52 h-52 bg-purple-500" : "w-40 h-40"}
              `}
                        >
                            <img
                                src={product.image}
                                alt="product"
                                className="w-24 object-contain"
                            />
                        </div>
                    );
                })}

            </div>

        </section>
    );
};