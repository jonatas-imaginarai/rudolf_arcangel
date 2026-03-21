import { ProductCard } from '../ProductCard'
import { productObject } from '@/scripts/ProductObject/productObject'

const styleProductList = 'flex w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-center justify-between'

export const ProductList = () => {

/* fetc */

    return (
        <div className='px-16 flex items-center justify-center'>
            <div className={styleProductList}>
                {productObject.map( p => (
                    <div key={p.id}>
                        <ProductCard item={p} />
                    </div>

                ) ) }
            </div>
        {/* <ProductCard productos={productObject} /> */}
        </div>
    )
}