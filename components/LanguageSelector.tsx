'use client'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, Check } from 'lucide-react'
import '@/lib/i18n'

const languages = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'pt', name: 'Português', flag: '🇧🇷' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
]

export default function LanguageSelector() {
  const { i18n } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)

  const current = languages.find(l => l.code === i18n.language) ?? languages[0]

  const handleSelect = (code: string) => {
    i18n.changeLanguage(code)
    localStorage.setItem('studioai_lang', code)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(o => !o)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/5 transition-all text-sm text-gray-300"
        aria-label="Select language"
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="hidden sm:inline font-medium">{current.name}</span>
        <ChevronDown className={`w-3 h-3 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute end-0 top-full mt-2 z-50 w-44 rounded-xl overflow-hidden shadow-2xl border border-white/10 bg-[#111111]">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-start transition-colors hover:bg-white/5 ${
                  lang.code === i18n.language
                    ? 'text-[#D4AF37] bg-[#D4AF37]/5'
                    : 'text-gray-300'
                }`}
              >
                <span className="text-base leading-none">{lang.flag}</span>
                <span className="flex-1">{lang.name}</span>
                {lang.code === i18n.language && (
                  <Check className="w-3 h-3 text-[#D4AF37]" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
