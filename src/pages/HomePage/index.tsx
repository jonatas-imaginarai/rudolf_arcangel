import { HeroSection } from "@/sections/HeroSection"
import { Header } from '../../components/Header'
import { ProductSection } from "@/sections/ProductSection"

export const HomePage = () => {
    return (
        <>
            <div className='min-h-screen'>
                <Header />
                <HeroSection />
            </div>
            <ProductSection />
        </>
    )
}