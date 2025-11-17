import { notFound } from "next/navigation"
import { industries } from "@/data/industries"
import { IndustryHero } from "@/components/sections/industry/IndustryHero"
import { IndustryChallenges } from "@/components/sections/industry/IndustryChallenges"
import { IndustrySolutions } from "@/components/sections/industry/IndustrySolutions"
import { IndustrySegments } from "@/components/sections/industry/IndustrySegments"
import { IndustryProducts } from "@/components/sections/industry/IndustryProducts"
import { IndustryCaseStudy } from "@/components/sections/industry/IndustryCaseStudy"
import { CTA } from "@/components/sections/CTA"

export async function generateStaticParams() {
  return Object.keys(industries).map((slug) => ({
    slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const industry = industries[params.slug]

  if (!industry) {
    return {
      title: "Industry Not Found",
    }
  }

  return {
    title: `${industry.title} - Systech ERP Solutions`,
    description: industry.description,
  }
}

export default function IndustryPage({ params }: { params: { slug: string } }) {
  const industry = industries[params.slug]

  if (!industry) {
    notFound()
  }

  return (
    <>
      <IndustryHero industry={industry} />
      <IndustryChallenges challenges={industry.challenges} />
      <IndustrySolutions solutions={industry.solutions} />
      <IndustrySegments segments={industry.segments} />
      <IndustryProducts products={industry.products} />
      {industry.caseStudy && <IndustryCaseStudy caseStudy={industry.caseStudy} />}
      <CTA />
    </>
  )
}
