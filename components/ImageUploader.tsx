'use client'
import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, X, User } from 'lucide-react'
import Image from 'next/image'
import { useTranslation } from 'react-i18next'
import '@/lib/i18n'

interface ImageUploaderProps {
  onImageSelect: (base64: string, preview: string) => void
  preview: string | null
  onClear: () => void
}

export default function ImageUploader({ onImageSelect, preview, onClear }: ImageUploaderProps) {
  const [isDragActive, setIsDragActive] = useState(false)
  const { t } = useTranslation()

  const processFile = useCallback((file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      onImageSelect(result, result)
    }
    reader.readAsDataURL(file)
  }, [onImageSelect])

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setIsDragActive(false)
    if (acceptedFiles.length > 0) {
      processFile(acceptedFiles[0])
    }
  }, [processFile])

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxFiles: 1,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
  })

  if (preview) {
    return (
      <div className="relative w-full aspect-square max-w-xs mx-auto rounded-2xl overflow-hidden gold-border gold-glow">
        <Image src={preview} alt="Uploaded face" fill className="object-cover" unoptimized />
        <button
          onClick={onClear}
          className="absolute top-2 end-2 w-8 h-8 bg-black/70 rounded-full flex items-center justify-center hover:bg-red-500/80 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="absolute bottom-2 start-2 bg-black/60 backdrop-blur-sm rounded-lg px-2 py-1">
          <p className="text-xs text-[#D4AF37] font-medium">{t('uploader.uploaded')}</p>
        </div>
      </div>
    )
  }

  return (
    <div
      {...getRootProps()}
      className={`relative w-full aspect-square max-w-xs mx-auto rounded-2xl border-2 border-dashed cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-4 ${
        isDragActive
          ? 'border-[#D4AF37] bg-[#D4AF37]/5 scale-105'
          : 'border-[#D4AF37]/30 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/5 bg-white/2'
      }`}
    >
      <input {...getInputProps()} />
      <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
        isDragActive ? 'bg-[#D4AF37]/20' : 'bg-white/5'
      }`}>
        {isDragActive ? (
          <Upload className="w-7 h-7 text-[#D4AF37]" />
        ) : (
          <User className="w-7 h-7 text-gray-500" />
        )}
      </div>
      <div className="text-center px-4">
        <p className="text-sm font-medium text-gray-300">
          {isDragActive ? t('uploader.dragActive') : t('uploader.placeholder')}
        </p>
        <p className="text-xs text-gray-500 mt-1">{t('uploader.hint')}</p>
        <p className="text-xs text-gray-600 mt-1">{t('uploader.hint2')}</p>
      </div>
    </div>
  )
}
