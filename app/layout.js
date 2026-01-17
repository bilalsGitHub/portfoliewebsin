import './globals.css'
import { Inter } from 'next/font/google'
import { LanguageProvider } from '@/lib/LanguageContext'
import LanguageWrapper from '@/components/LanguageWrapper'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Novorum Trade LLC | AI-Powered Solutions & E-Commerce Excellence',
  description: 'Engineering intelligence through autonomous AI agents and scalable e-commerce solutions. Trans-atlantic innovation bridging US and European markets.',
  keywords: 'AI agents, e-commerce, Amazon integration, web development, data science, software engineering',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LanguageProvider>
          <LanguageWrapper>
            {children}
          </LanguageWrapper>
        </LanguageProvider>
      </body>
    </html>
  )
}
