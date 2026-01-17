'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

// Technology icons mapping - Professional SVG icons
const techIcons = {
  'HTML': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 18l-8.5 2.5L3 3l17 1-8.5 2.5L12 18zm0-12.5L4.5 6.5 5 16.5l7-2V5.5z"/>
    </svg>
  ),
  'CSS': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 18l-8.5 2.5L3 3l17 1-8.5 2.5L12 18zm0-12.5L4.5 6.5 5 16.5l7-2V5.5z"/>
    </svg>
  ),
  'JavaScript': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.12c-.63.15-1.219.54-1.59 1.11-1.239 1.5-1.875 3.3-1.755 5.7.06.51.24 1.035.51 1.51.39.72 1.035 1.305 1.8 1.645 1.5.645 3.3.75 4.8.3.705-.24 1.29-.66 1.755-1.125.27-.27.48-.585.63-.93.135-.315.24-.66.3-1.02.015-.21.015-.42.015-.63-.015-.21-.015-.435-.06-.645l-.06-.21c-.09-.27-.21-.54-.36-.78l-.09-.15c-.15-.27-.33-.51-.51-.75l-.12-.15c-.27-.33-.54-.615-.84-.885-.27-.24-.585-.45-.915-.615l-.15-.09c-.33-.18-.675-.315-1.02-.42l-.21-.06c-.21-.06-.435-.09-.66-.105-.21-.015-.42-.015-.63-.015-.21 0-.42.015-.63.06l-.21.06c-.345.105-.69.24-1.02.42l-.15.09c-.33.165-.645.375-.915.615-.3.27-.57.555-.84.885l-.12.15c-.18.24-.36.48-.51.75l-.09.15c-.15.24-.27.51-.36.78l-.06.21c-.045.21-.06.435-.06.645 0 .21.015.42.015.63.06.36.165.705.3 1.02.15.345.36.66.63.93.465.465 1.05.885 1.755 1.125 1.5.45 3.3.345 4.8-.3.765-.34 1.41-.925 1.8-1.645.27-.475.45-1 .51-1.51.12-2.4-.516-4.2-1.755-5.7z"/>
    </svg>
  ),
  'TypeScript': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0H1.125zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.89.407 1.262.628.372.222.69.473.955.753.264.279.473.598.627.957.154.359.23.768.23 1.227 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25a1.688 1.688 0 0 0 .41-.38.957.957 0 0 0 .14-.49c0-.144-.04-.28-.12-.404a1.388 1.388 0 0 0-.31-.37 3.308 3.308 0 0 0-.444-.35 5.716 5.716 0 0 0-.617-.35 9.303 9.303 0 0 0-.738-.31 5.228 5.228 0 0 1-1.263-.62 2.778 2.778 0 0 1-.717-.87c-.17-.333-.255-.73-.255-1.192 0-.45.08-.856.24-1.22.16-.363.39-.674.69-.933.3-.26.66-.46 1.08-.6.42-.14.89-.21 1.41-.21zm-15.113.188h2.18c.48 0 .91.033 1.29.1.38.065.71.17.99.314.28.144.51.322.69.534.18.212.31.456.39.732.08.277.12.58.12.91 0 .342-.037.66-.11.953a2.465 2.465 0 0 1-.33.79 2.17 2.17 0 0 1-.54.6c-.23.15-.5.28-.81.39-.31.11-.65.19-1.02.23v2.7H3.375V9.938zm2.18 1.688a3.15 3.15 0 0 0-.45.03 2.88 2.88 0 0 0-.42.08c-.12.04-.23.09-.33.15a.94.94 0 0 0-.24.21.72.72 0 0 0-.15.27c-.04.1-.06.22-.06.35 0 .2.04.38.12.53.08.15.19.28.33.38.14.1.3.18.49.23.19.05.4.08.63.1v-2.55zm12.221 3.937c.4 0 .78.04 1.14.12.36.08.7.2 1.02.36v2.49a5.572 5.572 0 0 0-.75-.35 4.597 4.597 0 0 0-.87-.23 5.87 5.87 0 0 0-1.08-.1c-.3 0-.57.03-.81.09a2.11 2.11 0 0 0-.6.26c-.16.1-.29.23-.38.38a.95.95 0 0 0-.14.5c0 .19.05.36.15.51.1.15.24.29.42.41.18.12.4.23.66.33.26.1.55.2.87.3.4.14.76.3 1.08.48.32.18.59.39.81.63.22.24.39.52.51.84.12.32.18.69.18 1.11 0 .48-.09.9-.27 1.26a2.778 2.778 0 0 1-.75.96 3.687 3.687 0 0 1-1.11.6c-.43.15-.91.22-1.44.22a8.78 8.78 0 0 1-1.74-.17 5.334 5.334 0 0 1-1.47-.54v-2.55a5.495 5.495 0 0 0 3.15 1.05z"/>
    </svg>
  ),
  'Python': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M14.5 0h-5C6.916 0 5.5 1.416 5.5 3.5v2.5h-2C2.119 6 1 7.119 1 8.5v7C1 16.881 2.119 18 3.5 18h2v2.5c0 2.084 1.416 3.5 3.5 3.5h5c2.084 0 3.5-1.416 3.5-3.5v-2h2c1.381 0 2.5-1.119 2.5-2.5v-7C22.5 7.119 21.381 6 20 6h-2V3.5C18 1.416 16.584 0 14.5 0zM9.5 2h5c.825 0 1.5.675 1.5 1.5S15.325 5 14.5 5h-5C8.675 5 8 4.325 8 3.5S8.675 2 9.5 2zm-6 6h2c.553 0 1 .447 1 1s-.447 1-1 1h-2c-.553 0-1-.447-1-1s.447-1 1-1zm13 10.5c0 .825-.675 1.5-1.5 1.5h-5c-.825 0-1.5-.675-1.5-1.5S8.675 17 9.5 17h5c.825 0 1.5.675 1.5 1.5zm3-7h-2c-.553 0-1-.447-1-1s.447-1 1-1h2c.553 0 1 .447 1 1s-.447 1-1 1z"/>
    </svg>
  ),
  'SQL': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 16.894c-1.789 1.789-4.105 2.106-5.894 2.106-1.789 0-4.105-.317-5.894-2.106-1.789-1.789-2.106-4.105-2.106-5.894 0-1.789.317-4.105 2.106-5.894 1.789-1.789 4.105-2.106 5.894-2.106 1.789 0 4.105.317 5.894 2.106 1.789 1.789 2.106 4.105 2.106 5.894 0 1.789-.317 4.105-2.106 5.894zM12 4c-4.418 0-8 3.582-8 8s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8zm0 2c3.314 0 6 2.686 6 6s-2.686 6-6 6-6-2.686-6-6 2.686-6 6-6z"/>
    </svg>
  ),
  'AI': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
  ),
  'Cypress': (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm-1 3v10h2V5h-2zm0 12v2h2v-2h-2z"/>
    </svg>
  ),
  'Playwright': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  'Helium10': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  'Keepa': (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
  'and more..': null,
  'und mehr..': null,
  'y más..': null,
  'et plus..': null
}

export default function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-20 md:py-32 bg-gradient-to-b from-white to-primary-50 dark:from-neutral-950 dark:to-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-6">
              {t.about.title}
            </h2>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 mb-6">
              {t.about.p1} <span className="font-semibold text-primary-600 dark:text-primary-400">{t.about.p1_usa}</span> {t.about.p1_with} <span className="font-semibold text-primary-600 dark:text-primary-400">{t.about.p1_germany}</span>{t.about.p1_end}
            </p>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 mb-6">
              {t.about.p2}
            </p>
            <p className="text-base md:text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              {t.about.p3} <span className="font-semibold text-primary-600 dark:text-primary-400">{t.about.p3_bold}</span>{t.about.p3_end}
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4 shrink-0">
                  <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white mb-1">{t.about.mission_title}</h4>
                  <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">{t.about.mission_desc}</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4 shrink-0">
                  <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white mb-1">{t.about.global_title}</h4>
                  <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">{t.about.global_desc}</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded-lg mr-4 shrink-0">
                  <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900 dark:text-white mb-1">{t.about.innovation_title}</h4>
                  <p className="text-sm md:text-base text-neutral-600 dark:text-neutral-400">{t.about.innovation_desc}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white dark:bg-neutral-800 p-6 md:p-10 rounded-2xl shadow-xl mt-8 lg:mt-0"
          >
            <h3 className="text-xl md:text-2xl font-bold text-neutral-900 dark:text-white mb-6 md:mb-8">{t.about.tech_title}</h3>
            
            <div className="space-y-4">
              {t.about.tech_items.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center"
                >
                  <span className="w-2 h-2 bg-primary-600 dark:bg-primary-400 rounded-full mr-4 shrink-0"></span>
                  <span className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base">{item}</span>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 md:mt-10 pt-8 border-t border-neutral-200 dark:border-neutral-700">
              <p className="text-neutral-600 dark:text-neutral-400 italic text-sm md:text-base">
                {t.about.quote}
              </p>
              <p className="text-neutral-900 dark:text-white font-semibold mt-2 text-sm md:text-base">{t.about.founder}</p>
            </div>
          </motion.div>
        </div>

        {/* Technologies Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-16 md:mt-24"
        >
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mb-8 text-center"
          >
            {t.about.technologies_title}
          </motion.h3>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {t.about.technologies.frontend.map((tech, index) => (
              <motion.div
                key={`frontend-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="group relative"
              >
                <div className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <span className="font-semibold text-sm md:text-base">{tech}</span>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs px-2 py-1 rounded whitespace-nowrap">
                    {t.about.tech_category_frontend}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {t.about.technologies.backend.map((tech, index) => (
              <motion.div
                key={`backend-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (t.about.technologies.frontend.length + index) * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="group relative"
              >
                <div className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <span className="font-semibold text-sm md:text-base">{tech}</span>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs px-2 py-1 rounded whitespace-nowrap">
                    {t.about.tech_category_backend}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {t.about.technologies.ai.map((tech, index) => (
              <motion.div
                key={`ai-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (t.about.technologies.frontend.length + t.about.technologies.backend.length + index) * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="group relative"
              >
                <div className="px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 dark:from-purple-600 dark:to-purple-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <span className="font-semibold text-sm md:text-base">{tech}</span>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs px-2 py-1 rounded whitespace-nowrap">
                    {t.about.tech_category_ai}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {t.about.technologies.testing.map((tech, index) => (
              <motion.div
                key={`testing-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (t.about.technologies.frontend.length + t.about.technologies.backend.length + t.about.technologies.ai.length + index) * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="group relative"
              >
                <div className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 dark:from-orange-600 dark:to-orange-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <span className="font-semibold text-sm md:text-base">{tech}</span>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs px-2 py-1 rounded whitespace-nowrap">
                    {t.about.tech_category_testing}
                  </div>
                </div>
              </motion.div>
            ))}
            
            {t.about.technologies.amazon.map((tech, index) => (
              <motion.div
                key={`amazon-${index}`}
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (t.about.technologies.frontend.length + t.about.technologies.backend.length + t.about.technologies.ai.length + t.about.technologies.testing.length + index) * 0.05 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="group relative"
              >
                <div className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 dark:from-yellow-600 dark:to-yellow-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer">
                  <span className="font-semibold text-sm md:text-base">{tech}</span>
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs px-2 py-1 rounded whitespace-nowrap">
                    {t.about.tech_category_amazon}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
