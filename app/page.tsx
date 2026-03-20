'use client'
import { useState } from 'react'
import { Sparkles, Loader2, AlertCircle } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import ImageUploader from '@/components/ImageUploader'
import StyleSelector from '@/components/StyleSelector'
import ResultsGrid from '@/components/ResultsGrid'
import { studioStyles } from '@/lib/styles'
import { saveToHistory } from '@/lib/history'
import '@/lib/i18n'

export default function Home() {
  const { t } = useTranslation()
  const [imageBase64, setImageBase64] = useState<string | null>(null)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [selectedStyle, setSelectedStyle] = useState<string>('professional-corporate')
  const [numOutputs, setNumOutputs] = useState<number>(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [error, setError] = useState<string | null>(null)

  const handleImageSelect = (base64: string, preview: string) => {
    setImageBase64(base64)
    setImagePreview(preview)
    setGeneratedImages([])
    setError(null)
  }

  const handleClear = () => {
    setImageBase64(null)
    setImagePreview(null)
    setGeneratedImages([])
    setError(null)
  }

  const handleGenerate = async () => {
    if (!imageBase64) {
      setError(t('error.noImage'))
      return
    }
    setIsGenerating(true)
    setError(null)
    setGeneratedImages([])

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageBase64,
          styleId: selectedStyle,
          numOutputs,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || t('error.generic'))
      }

      setGeneratedImages(data.images)

      const style = studioStyles.find(s => s.id === selectedStyle)
      if (style && data.images.length > 0) {
        saveToHistory({
          imageUrls: data.images,
          style: style.name,
          styleId: style.id,
          thumbnail: data.images[0],
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : t('error.generic'))
    } finally {
      setIsGenerating(false)
    }
  }

  const currentStyle = studioStyles.find(s => s.id === selectedStyle)

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <div className="border-b border-white/5 bg-gradient-to-b from-[#D4AF37]/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-full px-4 py-1.5 mb-4">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span className="text-xs text-[#D4AF37] font-medium">{t('badge.tagline')}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-3">
            <span className="gold-text">{t('hero.title1')}</span>
            <br />
            <span className="text-white">{t('hero.title2')}</span>
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">
            {t('hero.description')}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Upload */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full gold-gradient flex items-center justify-center text-black text-xs font-bold">1</span>
                {t('step1.title')}
              </h2>
              <ImageUploader
                onImageSelect={handleImageSelect}
                preview={imagePreview}
                onClear={handleClear}
              />
            </div>

            {/* Number of outputs */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full gold-gradient flex items-center justify-center text-black text-xs font-bold">3</span>
                {t('step3.title')}
              </h2>
              <div className="flex gap-2">
                {[1, 2, 4].map((n) => (
                  <button
                    key={n}
                    onClick={() => setNumOutputs(n)}
                    className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${
                      numOutputs === n
                        ? 'bg-[#D4AF37] text-black'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !imageBase64}
              className={`w-full py-4 rounded-2xl font-semibold text-base transition-all duration-300 flex items-center justify-center gap-3 ${
                isGenerating || !imageBase64
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'gold-gradient text-black hover:opacity-90 active:scale-95 gold-glow'
              }`}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t('generate.loading')}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {t('generate.button')}
                </>
              )}
            </button>

            {/* Error */}
            {error && (
              <div className="flex items-start gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}
          </div>

          {/* Right Column - Style Selector + Results */}
          <div className="lg:col-span-2 space-y-6">
            {/* Style Selector */}
            <div className="glass-card rounded-2xl p-5">
              <h2 className="text-sm font-semibold text-gray-300 mb-4 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full gold-gradient flex items-center justify-center text-black text-xs font-bold">2</span>
                {t('step2.title')}
                {currentStyle && (
                  <span className="ms-auto text-[#D4AF37] font-medium text-xs">
                    {currentStyle.icon} {t(`styles.${currentStyle.id}.name`, { defaultValue: currentStyle.name })}
                  </span>
                )}
              </h2>
              <StyleSelector
                styles={studioStyles}
                selectedStyle={selectedStyle}
                onSelect={setSelectedStyle}
              />
            </div>

            {/* Results */}
            {(isGenerating || generatedImages.length > 0) && (
              <div className="glass-card rounded-2xl p-5">
                <h2 className="text-sm font-semibold text-gray-300 mb-4">
                  {isGenerating ? (
                    <span className="flex items-center gap-2">
                      <Loader2 className="w-4 h-4 text-[#D4AF37] animate-spin" />
                      {t('generate.generatingTitle')}
                    </span>
                  ) : (
                    t('generate.resultsTitle', { count: generatedImages.length })
                  )}
                </h2>
                <ResultsGrid
                  images={generatedImages}
                  isLoading={isGenerating}
                  numOutputs={numOutputs}
                />
              </div>
            )}

            {/* Empty state */}
            {!isGenerating && generatedImages.length === 0 && (
              <div className="glass-card rounded-2xl p-10 text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-[#D4AF37]" />
                </div>
                <p className="text-gray-400 text-sm">
                  {t('generate.emptyState')}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
