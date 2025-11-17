"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  TruckIcon,
  Settings,
  Layers,
  Users,
  ArrowRight,
} from "lucide-react"

const products = [
  {
    icon: TruckIcon,
    title: "Supply Chain Suite",
    description: "End-to-end distribution management for pharma, FMCG, building materials, and more.",
    features: [
      "Purchase & Inventory Management",
      "Sales Force Automation",
      "Multi-location Warehousing",
      "Real-time Analytics",
    ],
    href: "/products/supply-chain",
  },
  {
    icon: Settings,
    title: "Manufacturing OS",
    description: "Complete manufacturing solution from planning to production to maintenance.",
    features: [
      "Production Planning & Scheduling",
      "Shop Floor Management",
      "Quality Control",
      "Equipment Maintenance",
    ],
    href: "/products/manufacturing",
  },
  {
    icon: Layers,
    title: "Textile Suite",
    description: "Specialized for spinning mills - fiber/RM to yarn with complete process control.",
    features: [
      "Mixing & Blending",
      "Process Monitoring",
      "Count-wise Tracking",
      "Waste Management",
    ],
    href: "/products/textile",
  },
  {
    icon: Layers,
    title: "Apparel Platform",
    description: "Comprehensive solution for woven, knits, and home textiles from yarn to finished goods.",
    features: [
      "Order Management",
      "Cutting & Stitching",
      "Style-wise Costing",
      "Export Documentation",
    ],
    href: "/products/apparel",
  },
  {
    icon: Users,
    title: "Business Apps",
    description: "HRMS, CRM, and essential business applications integrated with your ERP.",
    features: [
      "HR & Payroll",
      "Lead Management",
      "Customer Service",
      "Workflow Automation",
    ],
    href: "/products/business-apps",
  },
]

export function ProductShowcase() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comprehensive Product Suite
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Modular solutions that work together seamlessly. Pick what you need, scale as you grow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <product.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{product.title}</CardTitle>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{product.description}</p>
                  <ul className="space-y-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <svg
                          className="h-5 w-5 text-green-500 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group" asChild>
                    <Link href={product.href}>
                      Explore {product.title}
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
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
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Button size="lg" asChild>
            <Link href="/products">
              View All Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
