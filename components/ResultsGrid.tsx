'use client'
import Image from 'next/image'
import { Download, Loader2 } from 'lucide-react'

interface ResultsGridProps {
  images: string[]
  isLoading: boolean
  numOutputs: number
}

export default function ResultsGrid({ images, isLoading, numOutputs }: ResultsGridProps) {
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

  if (isLoading) {
    return (
      <div className={`grid gap-4 ${numOutputs === 1 ? 'grid-cols-1 max-w-md mx-auto' : numOutputs === 2 ? 'grid-cols-2' : 'grid-cols-2'}`}>
        {Array.from({ length: numOutputs }).map((_, i) => (
          <div key={i} className="aspect-square rounded-2xl shimmer border border-white/5 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin" />
          </div>
        ))}
      </div>
    )
  }

  if (images.length === 0) return null

  return (
    <div className={`grid gap-4 ${images.length === 1 ? 'grid-cols-1 max-w-md mx-auto' : 'grid-cols-2'}`}>
      {images.map((url, index) => (
        <div key={index} className="relative group aspect-square rounded-2xl overflow-hidden gold-border">
          <Image
            src={url}
            alt={`Generated studio photo ${index + 1}`}
            fill
            className="object-cover"
            unoptimized
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-200" />
          <button
            onClick={() => handleDownload(url, index)}
            className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-200 w-10 h-10 bg-[#D4AF37] rounded-full flex items-center justify-center hover:bg-[#E8C84B] shadow-lg"
          >
            <Download className="w-4 h-4 text-black" />
          </button>
          <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1">
            <p className="text-xs text-white font-medium">Photo {index + 1}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
