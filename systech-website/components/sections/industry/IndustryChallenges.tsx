"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

interface IndustryChallengesProps {
  challenges: {
    title: string
    items: string[]
  }
}

export function IndustryChallenges({ challenges }: IndustryChallengesProps) {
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
            {challenges.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {challenges.items.map((item, index) => (
            <motion.div
              key={index}
              className="flex items-start gap-4 p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
              <span className="text-gray-700 font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
