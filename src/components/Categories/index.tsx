import catBanana from '../../assets/img/categories/banana.webp'

type ProductImg = {
    id: string,
    nameProduct: string,
    imgProduct: string
}

const CategoryProducts: ProductImg[] = [
    { id: '1', nameProduct: 'banana', imgProduct: catBanana },
    { id: '2', nameProduct: 'aaa', imgProduct: catBanana },
    { id: '3', nameProduct: 'bbb', imgProduct: catBanana },
    { id: '4', nameProduct: 'ccc', imgProduct: catBanana },
    { id: '5', nameProduct: 'ddd', imgProduct: catBanana },
]

export const Categories = () => {
    return (
        <div className='flex gap-12 items-center justify-center'>
            {CategoryProducts.map(cat => (

                <div className='flex flex-col items-center justify-center mt-12'>
                    <div className='relative w-40 h-40 rounded-full border-4 border-black flex flex-col items-center justify-center bg-white hover:bg-cyan-100 cursor-pointer active:bg-cyan-50 active:scale-[95%]'>
                        <img className='object-contain h-[80%] w-[80%]' src={cat.imgProduct} alt={cat.nameProduct} />
                    </div>
                    <p className='mt-4 font-semibold text-stone-700'>{cat.nameProduct}</p>
                </div>

            ))}

        </div>
    )
}