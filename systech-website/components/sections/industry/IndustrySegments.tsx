"use client"

import { motion } from "framer-motion"
import { Badge } from "@/components/ui/badge"

interface IndustrySegmentsProps {
  segments: {
    title: string
    items: string[]
  }
}

export function IndustrySegments({ segments }: IndustrySegmentsProps) {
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
            {segments.title}
          </h2>
        </motion.div>

        <motion.div
          className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {segments.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Badge
                variant="secondary"
                className="px-6 py-3 text-base font-medium hover:bg-primary hover:text-white transition-colors cursor-default"
              >
                {item}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
