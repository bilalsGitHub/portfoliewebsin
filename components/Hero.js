'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-primary-50 to-white dark:from-neutral-900 dark:to-neutral-950 pt-20 md:pt-0 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <motion.h1 
            className="text-4xl sm:text-5xl md:text-7xl font-bold text-neutral-900 dark:text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {t.hero.title1} <br className="hidden md:block" />
            <span className="text-gradient">{t.hero.title2}</span>
          </motion.h1>
          
          <motion.p 
            className="text-lg sm:text-xl md:text-2xl text-neutral-600 dark:text-neutral-400 mb-6 max-w-3xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {t.hero.subtitle1} <span className="font-semibold text-neutral-800 dark:text-neutral-200">{t.hero.subtitle1_bold}</span> {t.hero.subtitle1_and} <span className="font-semibold text-neutral-800 dark:text-neutral-200">{t.hero.subtitle1_trade}</span>. 
            {t.hero.subtitle2} <span className="text-primary-600 dark:text-primary-400 font-semibold">{t.hero.subtitle2_bold}</span>{t.hero.subtitle2_end}
          </motion.p>

          <motion.p 
            className="text-base md:text-lg text-neutral-500 dark:text-neutral-500 mb-8 md:mb-12 max-w-2xl mx-auto px-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center px-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 font-medium"
            >
              {t.hero.cta_start}
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-transparent text-primary-600 dark:text-primary-400 border-2 border-primary-600 dark:border-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-300 font-medium"
            >
              {t.hero.cta_see}
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-neutral-200 dark:divide-neutral-800"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="pt-8 first:pt-0 md:pt-0 p-4">
            <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{t.hero.stat_build}</div>
            <div className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">{t.hero.stat_build_desc}</div>
          </div>
          <div className="pt-8 md:pt-0 p-4">
            <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{t.hero.stat_grow}</div>
            <div className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">{t.hero.stat_grow_desc}</div>
          </div>
          <div className="pt-8 md:pt-0 p-4">
            <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{t.hero.stat_solve}</div>
            <div className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">{t.hero.stat_solve_desc}</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
