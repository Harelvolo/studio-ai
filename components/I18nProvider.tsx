'use client'
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import '@/lib/i18n'
import { RTL_LANGS } from '@/lib/i18n'

export default function I18nProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation()

  // Restore saved language on mount
  useEffect(() => {
    const saved = localStorage.getItem('studioai_lang')
    if (saved && saved !== i18n.language) {
      i18n.changeLanguage(saved)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  // Apply RTL and lang attribute when language changes
  useEffect(() => {
    const dir = RTL_LANGS.includes(i18n.language) ? 'rtl' : 'ltr'
    document.documentElement.dir = dir
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return <>{children}</>
}
