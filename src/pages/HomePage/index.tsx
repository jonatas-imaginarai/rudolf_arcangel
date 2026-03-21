import { HeroSection } from "@/sections/HeroSection"
import { Header } from '../../components/Header'
import { ProductSection } from "@/sections/ProductSection"

export const HomePage = () => {
    return (
        <>
            <div className='min-h-screen overflow-hidden'>
                <Header />
                <HeroSection />
            </div>
            <hr className="w-full border-4 border-black mt-20"/>
            <ProductSection />
        </>
    )
}