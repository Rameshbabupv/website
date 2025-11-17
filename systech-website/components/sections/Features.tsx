"use client"

import { motion } from "framer-motion"
import {
  Zap,
  Shield,
  Smartphone,
  Globe,
  BarChart3,
  RefreshCw,
} from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Modern architecture built for speed. Real-time updates across all devices.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-level encryption, role-based access, and complete audit trails.",
  },
  {
    icon: Smartphone,
    title: "Mobile First",
    description: "Full functionality on any device. Work from anywhere, anytime.",
  },
  {
    icon: Globe,
    title: "Cloud & On-Premise",
    description: "Choose SaaS convenience or on-premise control. Your data, your choice.",
  },
  {
    icon: BarChart3,
    title: "AI-Powered Insights",
    description: "Predictive analytics, automated alerts, and intelligent recommendations.",
  },
  {
    icon: RefreshCw,
    title: "Seamless Integration",
    description: "Connect with existing tools via API. IoT, BI, and third-party integrations.",
  },
]

export function Features() {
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
            Why Choose Systech?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Not just another ERP. A platform designed for adaptability and user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 mb-4">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
