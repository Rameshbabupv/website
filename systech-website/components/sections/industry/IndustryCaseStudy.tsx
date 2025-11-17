"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

interface IndustryCaseStudyProps {
  caseStudy: {
    company: string
    result: string
    quote: string
  }
}

export function IndustryCaseStudy({ caseStudy }: IndustryCaseStudyProps) {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 to-cyan-600 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Quote className="h-12 w-12 mx-auto mb-6 text-blue-200" />

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Success Story
          </h2>

          <p className="text-xl md:text-2xl font-medium mb-6 italic">
            "{caseStudy.quote}"
          </p>

          <div className="text-blue-100 mb-4">
            <div className="font-semibold text-lg">{caseStudy.company}</div>
          </div>

          <div className="inline-block px-6 py-3 rounded-lg bg-white/10 backdrop-blur-sm">
            <div className="text-sm font-medium text-blue-100 mb-1">Results</div>
            <div className="text-lg font-bold">{caseStudy.result}</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
