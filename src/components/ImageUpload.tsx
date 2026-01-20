'use client'

import { useRef, useState } from 'react'

interface ImageUploadProps {
  onImageSelect: (file: File | null) => void
  selectedImage: File | null
}

export default function ImageUpload({ onImageSelect, selectedImage }: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [dragOver, setDragOver] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      onImageSelect(file)
      
      // Create preview URL
      const url = URL.createObjectURL(file)
      setPreviewUrl(url)
    } else {
      alert('이미지 파일만 업로드 가능합니다.')
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const removeImage = () => {
    onImageSelect(null)
    setPreviewUrl(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-6">
      <div
        className={`upload-area ${dragOver ? 'dragover' : ''} cursor-pointer min-h-[200px] flex items-center justify-center`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        
        {!selectedImage ? (
          <div className="space-y-6 text-center">
            <div className="text-6xl opacity-80">📷</div>
            <div>
              <p className="text-xl font-semibold text-white mb-2">
                지도 이미지를 업로드하세요
              </p>
              <p className="text-white/70 text-base">
                클릭하거나 드래그 앤 드롭으로 업로드
              </p>
              <div className="mt-4 inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm text-white/90">
                <span className="mr-2">📱</span>
                JPG, PNG, GIF 지원
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-center">
            <div className="text-5xl">✅</div>
            <div>
              <p className="text-lg font-semibold text-white">
                {selectedImage.name}
              </p>
              <p className="text-white/70 text-sm mt-1">
                {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
              </p>
              <div className="mt-3 inline-flex items-center px-3 py-1 bg-green-500/20 rounded-full text-sm text-green-300">
                <span className="mr-2">🎉</span>
                업로드 완료
              </div>
            </div>
          </div>
        )}
      </div>

      {previewUrl && (
        <div className="relative group">
          <div className="glass p-4 rounded-2xl">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full max-h-80 object-contain rounded-xl"
            />
          </div>
          <button
            onClick={removeImage}
            className="absolute top-6 right-6 bg-red-500/90 hover:bg-red-600 text-white rounded-full p-3 transition-all duration-200 opacity-0 group-hover:opacity-100 transform scale-90 hover:scale-100"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
