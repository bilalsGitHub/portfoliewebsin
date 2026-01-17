'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

export default function Services() {
  const { t } = useLanguage()

  return (
    <section id="services" className="py-20 md:py-32 bg-white dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4 md:mb-6">
            {t.services.title}
          </h2>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto">
            {t.services.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {t.services.items.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ 
                delay: index * 0.15, 
                duration: 0.6,
                ease: [0.25, 0.46, 0.45, 0.94]
              }}
              className="bg-neutral-50 dark:bg-neutral-900 p-6 md:p-8 rounded-2xl card-hover border border-transparent dark:border-neutral-800"
            >
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index * 0.15) + 0.2 }}
                className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white mb-3"
              >
                {service.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index * 0.15) + 0.3 }}
                className="text-neutral-600 dark:text-neutral-400 mb-6 text-sm md:text-base"
              >
                {service.description}
              </motion.p>
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.4, 
                      delay: (index * 0.15) + 0.4 + (idx * 0.08),
                      ease: "easeOut"
                    }}
                    className="flex items-start text-neutral-700 dark:text-neutral-300 text-sm md:text-base"
                  >
                    <span className="text-primary-600 dark:text-primary-400 mr-2 mt-1">✓</span>
                    <span>{feature}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
