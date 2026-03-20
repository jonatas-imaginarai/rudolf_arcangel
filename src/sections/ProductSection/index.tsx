import { ProductList } from '../../components/ProductList'

export const ProductSection = () => {
    return (
        <>
            <hr className='w-full border-4 border-black mt-10 mb-10' />
            <div className='px-16 mt-10 bg-[#f7f4ef]'>
                <p className='font-medium text-2xl mb-12 text-black'>Productos</p>
                <ProductList />
            </div>
        </>
        
    )
}