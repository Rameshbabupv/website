import { Hero } from "@/components/sections/Hero"
import { IndustrySelector } from "@/components/sections/IndustrySelector"
import { ProductShowcase } from "@/components/sections/ProductShowcase"
import { Features } from "@/components/sections/Features"
import { Stats } from "@/components/sections/Stats"
import { Testimonials } from "@/components/sections/Testimonials"
import { CTA } from "@/components/sections/CTA"

export default function Home() {
  return (
    <>
      <Hero />
      <IndustrySelector />
      <ProductShowcase />
      <Features />
      <Stats />
      <Testimonials />
      <CTA />
    </>
  )
}
