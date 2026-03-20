'use client'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Clock, Trash2, Download, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { getHistory, clearHistory, HistoryItem } from '@/lib/history'
import { studioStyles } from '@/lib/styles'
import '@/lib/i18n'

export default function HistoryPage() {
  const { t, i18n } = useTranslation()
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [selectedItem, setSelectedItem] = useState<HistoryItem | null>(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  const handleClearHistory = () => {
    if (confirm(t('history.confirmClear'))) {
      clearHistory()
      setHistory([])
      setSelectedItem(null)
    }
  }

  const handleDownload = async (url: string, index: number) => {
    try {
      const response = await fetch(url)
      const blob = await response.blob()
      const blobUrl = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = blobUrl
      a.download = `studioai-photo-${index + 1}.jpg`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(blobUrl)
    } catch {
      window.open(url, '_blank')
    }
  }

  const formatDate = (timestamp: number) => {
    return new Intl.DateTimeFormat(i18n.language, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestamp))
  }

  const getStyleIcon = (styleId: string) => {
    return studioStyles.find(s => s.id === styleId)?.icon || '📷'
  }

  const getStyleName = (item: HistoryItem) => {
    return t(`styles.${item.styleId}.name`, { defaultValue: item.style })
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="border-b border-white/5 bg-gradient-to-b from-[#D4AF37]/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
                <Clock className="w-5 h-5 text-black" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{t('history.title')}</h1>
                <p className="text-gray-500 text-sm">{t('history.sessions', { count: history.length })}</p>
              </div>
            </div>
            {history.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all text-sm"
              >
                <Trash2 className="w-4 h-4" />
                {t('history.clearAll')}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {history.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
              <Clock className="w-10 h-10 text-[#D4AF37]" />
            </div>
            <h2 className="text-xl font-semibold text-gray-300 mb-2">{t('history.noHistoryTitle')}</h2>
            <p className="text-gray-500 text-sm">{t('history.noHistoryDesc')}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {history.map((item) => (
              <div
                key={item.id}
                onClick={() => { setSelectedItem(item); setSelectedImageIndex(0) }}
                className="glass-card rounded-xl overflow-hidden cursor-pointer hover:border-[#D4AF37]/40 hover:gold-glow transition-all duration-200 group"
              >
                <div className="relative aspect-square">
                  <Image
                    src={item.thumbnail}
                    alt={getStyleName(item)}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    unoptimized
                  />
                  {item.imageUrls.length > 1 && (
                    <div className="absolute top-2 end-2 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5 text-xs text-white">
                      {item.imageUrls.length}x
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-sm">{getStyleIcon(item.styleId)}</span>
                    <span className="text-xs font-medium text-gray-200 truncate">{getStyleName(item)}</span>
                  </div>
                  <p className="text-xs text-gray-500">{formatDate(item.timestamp)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Expanded View Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative glass-card rounded-2xl max-w-2xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="text-lg">{getStyleIcon(selectedItem.styleId)}</span>
                <div>
                  <p className="font-semibold text-white text-sm">{getStyleName(selectedItem)}</p>
                  <p className="text-xs text-gray-500">{formatDate(selectedItem.timestamp)}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Image */}
            <div className="relative aspect-square">
              <Image
                src={selectedItem.imageUrls[selectedImageIndex]}
                alt="Generated photo"
                fill
                className="object-cover"
                unoptimized
              />
              {selectedItem.imageUrls.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImageIndex(Math.max(0, selectedImageIndex - 1))}
                    disabled={selectedImageIndex === 0}
                    className="absolute start-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 flex items-center justify-center disabled:opacity-30 hover:bg-black/80 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setSelectedImageIndex(Math.min(selectedItem.imageUrls.length - 1, selectedImageIndex + 1))}
                    disabled={selectedImageIndex === selectedItem.imageUrls.length - 1}
                    className="absolute end-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 flex items-center justify-center disabled:opacity-30 hover:bg-black/80 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {selectedItem.imageUrls.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImageIndex(i)}
                        className={`w-2 h-2 rounded-full transition-all ${i === selectedImageIndex ? 'bg-[#D4AF37] w-4' : 'bg-white/40'}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 flex justify-end gap-2">
              {selectedItem.imageUrls.map((url, i) => (
                <button
                  key={i}
                  onClick={() => handleDownload(url, i)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl gold-gradient text-black text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  <Download className="w-4 h-4" />
                  {selectedItem.imageUrls.length > 1
                    ? t('history.downloadN', { n: i + 1 })
                    : t('history.download')}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
