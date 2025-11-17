"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Package,
  Users,
  Warehouse,
  BarChart,
  Calendar,
  Factory,
  Shield,
  Wrench,
  Layers,
  Activity,
  Hash,
  Link as LinkIcon,
  ShoppingCart,
  Scissors,
  Calculator,
  Ship,
} from "lucide-react"

const iconMap: Record<string, any> = {
  Package,
  Users,
  Warehouse,
  BarChart,
  Calendar,
  Factory,
  Shield,
  Wrench,
  Layers,
  Activity,
  Hash,
  Link: LinkIcon,
  ShoppingCart,
  Scissors,
  Calculator,
  Ship,
}

interface IndustrySolutionsProps {
  solutions: {
    title: string
    description: string
    features: {
      title: string
      description: string
      icon: string
    }[]
  }
}

export function IndustrySolutions({ solutions }: IndustrySolutionsProps) {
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
            {solutions.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {solutions.description}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Package

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
