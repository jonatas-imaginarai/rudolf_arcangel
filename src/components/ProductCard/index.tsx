/* import bananaPhoto from '../../assets/img/categories/banana.webp' */

const styelProductCard = 'flex flex-col justify-between text-center mb-8 shadow-md shadow-black py-6 items-center px-8 w-[300px] h-[400px] border-2 border-black bg-white hover:translate-y-[-6px] transition overflow-hidden shrink-0'
const stylePhotoProductCard = 'object-contain w-[80%] h-[80%]'
const styleBottomProductCard = 'w-full flex flex-col items-center self-center justify-center text-center flex-1'
const styleTitleProductCard = 'w-full text-center font-bold text-stone-700 text-4xl py-4'
const stylePriceProductCard = 'mb-4 text-lg font-semibold text-stone-700'
const styleButtonProductCard = 'w-full border-2 py-1 px-2 border-black cursor-pointer shadow-[2px_2px_0px_black] hover:translate-x-[2px] hover:translate-y-[2px] bg-cyan-200 active:bg-cyan-100 transition'


type ProductCardProps = {
    id: number,
    nombre: string,
    precio: number,
    category: string,
    imagen: string
}

export const ProductCard = ({ item }: { item: ProductCardProps }) => {
    return (
        <>
            <div className={styelProductCard} key={item.id}>
                <img src={item.imagen} alt={item.nombre} className={stylePhotoProductCard} />
                <div className={styleBottomProductCard}>
                    <h3 className={styleTitleProductCard}>{item.nombre}</h3>
                    <p className={stylePriceProductCard}>
                        {new Intl.NumberFormat('es-AR', {
                            style: 'currency', currency: 'ARS', minimumFractionDigits: 0,
                            maximumFractionDigits: 0
                        }).format(item.precio)}
                    </p>
                    <button className={styleButtonProductCard}>Agregar al Carrito</button>
                </div>

            </div>
        </>
    )
}