import { BrandPromise } from "@/components/BrandPromise"
import { Footer } from "@/components/Footer"
import { FooterMarquee } from "@/components/FooterMarquee"
import { Gallery } from "@/components/Gallery"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { InstagramFeed } from "@/components/InstagramFeed"
import { OriginStory } from "@/components/OriginStory"
import { ProductGrid } from "@/components/ProductGrid"
import { Sustainability } from "@/components/Sustainability"

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        <Hero />
        <BrandPromise />
        <ProductGrid />
        <OriginStory />
        <Gallery />
        <Sustainability />
        <InstagramFeed />
      </main>
      <FooterMarquee />
      <Footer />
    </>
  )
}
