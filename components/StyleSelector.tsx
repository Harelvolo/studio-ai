'use client'
import { StudioStyle } from '@/lib/styles'
import { Check } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import '@/lib/i18n'

interface StyleSelectorProps {
  styles: StudioStyle[]
  selectedStyle: string
  onSelect: (styleId: string) => void
}

export default function StyleSelector({ styles, selectedStyle, onSelect }: StyleSelectorProps) {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {styles.map((style) => (
        <button
          key={style.id}
          onClick={() => onSelect(style.id)}
          className={`relative p-3 rounded-xl border transition-all duration-200 text-start group ${
            selectedStyle === style.id
              ? 'border-[#D4AF37] bg-[#D4AF37]/10 gold-glow'
              : 'border-white/10 hover:border-[#D4AF37]/40 hover:bg-white/5 bg-white/2'
          }`}
        >
          {selectedStyle === style.id && (
            <div className="absolute top-2 end-2 w-5 h-5 rounded-full bg-[#D4AF37] flex items-center justify-center">
              <Check className="w-3 h-3 text-black" />
            </div>
          )}
          <div className="text-2xl mb-2">{style.icon}</div>
          <p className={`text-xs font-semibold leading-tight ${
            selectedStyle === style.id ? 'text-[#D4AF37]' : 'text-gray-200'
          }`}>
            {t(`styles.${style.id}.name`, { defaultValue: style.name })}
          </p>
          <p className="text-xs text-gray-500 mt-0.5 leading-tight">
            {t(`styles.${style.id}.description`, { defaultValue: style.description })}
          </p>
        </button>
      ))}
    </div>
  )
}
