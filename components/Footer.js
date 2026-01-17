'use client'

import { motion } from 'framer-motion'
import { useLanguage } from '@/lib/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-neutral-900 dark:bg-black text-white py-12 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-gradient mb-4">Novorum Trade LLC</h3>
            <p className="text-neutral-400">
              {t.footer.description}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4">{t.footer.quick_links}</h4>
            <ul className="space-y-2">
              {[
                { href: '#services', text: t.nav.services },
                { href: '#about', text: t.nav.about },
                { href: '#contact', text: t.nav.contact }
              ].map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                >
                  <a href={link.href} className="text-neutral-400 hover:text-white transition-colors">
                    {link.text}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="pt-8 border-t border-neutral-800 text-center text-neutral-400"
        >
          <p>&copy; {new Date().getFullYear()} Novorum Trade LLC. {t.footer.rights}</p>
          <p className="mt-2 text-sm">{t.footer.operations}</p>
        </motion.div>
      </div>
    </footer>
  )
}
