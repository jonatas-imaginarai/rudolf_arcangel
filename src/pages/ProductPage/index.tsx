import { useParams } from 'react-router'

export const ProductPage = () => {

    const { prodId } = useParams()

    return (
        <>
            <h1>Hola acá pagina {prodId}</h1>
        </>
    )
}