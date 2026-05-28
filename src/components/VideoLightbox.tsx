'use client'

import { useState, useCallback } from 'react'

interface VideoLightboxProps {
  videoUrl: string
}

export function VideoLightbox({ videoUrl }: VideoLightboxProps) {
  const [isOpen, setIsOpen] = useState(false)

  const openModal = useCallback(() => setIsOpen(true), [])
  const closeModal = useCallback(() => setIsOpen(false), [])

  return (
    <>
      <div className="video-wrapper mx-auto mb-8">
        <button
          onClick={openModal}
          className="circle-play"
          aria-label="Play video"
          type="button"
        />
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          <div
            className="relative w-full max-w-[900px] mx-4 aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute -top-12 right-0 text-white text-[32px] font-[300] hover:opacity-70 transition-opacity bg-transparent border-none cursor-pointer z-10"
              aria-label="Close video"
              type="button"
            >
              ✕
            </button>
            <iframe
              src={`${videoUrl}?autoplay=1`}
              className="w-full h-full rounded-[12px]"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title="Platform demo video"
            />
          </div>
        </div>
      )}
    </>
  )
}
