"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Package,
  Factory,
  Shirt,
  Warehouse,
  ArrowRight,
} from "lucide-react"

const industries = [
  {
    icon: Package,
    title: "Distribution",
    description: "Pharma, FMCG, Building Materials & More",
    href: "/industries/distribution",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "Machinery, Foundry, Metal Fabrication",
    href: "/industries/manufacturing",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Shirt,
    title: "Textiles",
    description: "Cotton, Synthetic Yarn, Spinning Mills",
    href: "/industries/textiles",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Warehouse,
    title: "Apparel",
    description: "Woven, Knits, Home Textiles",
    href: "/industries/apparel",
    color: "from-green-500 to-teal-500",
  },
]

export function IndustrySelector() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Built for Your Industry
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Industry-specific solutions that speak your language and understand your challenges
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-xl transition-all duration-300 cursor-pointer h-full">
                <CardContent className="p-6">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${industry.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <industry.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {industry.title}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm">
                    {industry.description}
                  </p>
                  <Button
                    variant="ghost"
                    className="group/btn p-0 h-auto font-semibold text-primary"
                    asChild
                  >
                    <Link href={industry.href}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-gray-600 mb-4">
            Can't find your industry? We adapt to your unique needs.
          </p>
          <Button variant="outline" asChild>
            <Link href="/contact">Contact Us</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
