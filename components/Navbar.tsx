'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Camera, Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import LanguageSelector from '@/components/LanguageSelector'
import '@/lib/i18n'

export default function Navbar() {
  const pathname = usePathname()
  const { t } = useTranslation()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#D4AF37]/20 bg-[#0a0a0a]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gold-gradient flex items-center justify-center">
              <Camera className="w-4 h-4 text-black" />
            </div>
            <span className="text-xl font-bold gold-text">StudioAI</span>
          </Link>

          {/* Nav Links + Language Selector */}
          <div className="flex items-center gap-1">
            <Link
              href="/"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === '/'
                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Camera className="w-4 h-4" />
              {t('navbar.generate')}
            </Link>
            <Link
              href="/history"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === '/history'
                  ? 'bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Clock className="w-4 h-4" />
              {t('navbar.history')}
            </Link>
            <div className="ms-2">
              <LanguageSelector />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
