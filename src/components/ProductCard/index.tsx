import bananaPhoto from '../../assets/img/categories/banana.webp'

const styelProductCard = 'flex flex-col justify-between py-6 items-center flex-1 px-8 w-[300px] h-[400px] border-2 border-black'
const stylePhotoProductCard = 'object-contain w-full h-[40%]'
const styleTitleProductCard = 'font-semibold text-lg self-start'

export const ProductCard = () => {
    return (
        <>
            <div className={styelProductCard}>
                <img src={bananaPhoto} alt="Foto Producto" className={stylePhotoProductCard} />
                <div>
                    <h3 className={styleTitleProductCard}>Banana</h3>
                    <p>price</p>
                    <button>Add to Cart</button>
                </div>
                
            </div>
        </>
    )
}