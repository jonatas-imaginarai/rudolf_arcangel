import { ProductList } from '../../components/ProductList'

export const ProductSection = () => {
    return (
        <div className='mt-16'>
            <hr className='w-full border-4 border-black mt-10 mb-10' />
            <div className='px-16 mt-10 bg-cyan-200'>
                <p className='font-medium text-2xl mb-12 text-black'>Productos</p>
                <ProductList />
            </div>
        </div>
        
    )
}