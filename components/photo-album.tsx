"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X, Heart } from "lucide-react"
import Image from "next/image"

interface Photo {
  id: number
  src: string
  caption: string
}

const placeholderPhotos: Photo[] = [
  { id: 1, src: "/photos/memory-1.jpg", caption: "Our first adventure together" },
  { id: 2, src: "/photos/memory-2.jpg", caption: "That unforgettable sunset" },
  { id: 3, src: "/photos/memory-3.jpg", caption: "Laughing until we cried" },
  { id: 4, src: "/photos/memory-4.jpg", caption: "Best friends forever" },
  { id: 5, src: "/photos/memory-5.jpg", caption: "Making memories" },
  { id: 6, src: "/photos/memory-6.jpg", caption: "Adventures with you" },
]

export default function PhotoAlbum() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (photo: Photo, index: number) => {
    setSelectedPhoto(photo)
    setCurrentIndex(index)
  }

  const closeLightbox = () => setSelectedPhoto(null)

  const nextPhoto = () => {
    const newIndex = (currentIndex + 1) % placeholderPhotos.length
    setCurrentIndex(newIndex)
    setSelectedPhoto(placeholderPhotos[newIndex])
  }

  const prevPhoto = () => {
    const newIndex = (currentIndex - 1 + placeholderPhotos.length) % placeholderPhotos.length
    setCurrentIndex(newIndex)
    setSelectedPhoto(placeholderPhotos[newIndex])
  }

  return (
    <section className="py-20 px-4 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-sans text-gold mb-4">Our Precious Memories</h2>
        <p className="font-serif text-2xl text-pink">Every moment with you is a treasure</p>
      </motion.div>

      {/* Photo Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {placeholderPhotos.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 2 : -2 }}
            onClick={() => openLightbox(photo, index)}
            className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group shadow-lg shadow-pink/20"
          >
            {/* Decorative frame */}
            <div className="absolute inset-0 border-4 border-gold/30 rounded-xl z-10 pointer-events-none" />
            <div className="absolute inset-2 border-2 border-cream/20 rounded-lg z-10 pointer-events-none" />
            
            {/* Photo image */}
            <Image
              src={photo.src || "/placeholder.svg"}
              alt={photo.caption}
              fill
              className="object-cover"
            />
            
            {/* Hover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent flex items-end justify-center p-4 z-20"
            >
              <p className="text-cream font-serif text-lg text-center">{photo.caption}</p>
            </motion.div>

            {/* Corner decorations */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold/50 rounded-tl z-10" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold/50 rounded-tr z-10" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold/50 rounded-bl z-10" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold/50 rounded-br z-10" />
          </motion.div>
        ))}
      </div>

      {/* Add your photos hint */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-8 text-muted-foreground font-serif text-lg"
      >
        ✨ Add your own photos to the /public/photos folder ✨
      </motion.p>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 bg-background/95 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] w-full"
            >
              {/* Close button */}
              <button
                onClick={closeLightbox}
                className="absolute -top-12 right-0 text-cream hover:text-pink transition-colors z-10"
              >
                <X size={32} />
              </button>

              {/* Navigation */}
              <button
                onClick={(e) => { e.stopPropagation(); prevPhoto(); }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-gold/80 hover:bg-gold text-background p-2 rounded-full transition-colors z-10"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); nextPhoto(); }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-gold/80 hover:bg-gold text-background p-2 rounded-full transition-colors z-10"
              >
                <ChevronRight size={24} />
              </button>

              {/* Photo display */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border-4 border-gold/30 shadow-2xl">
                <Image
                  src={selectedPhoto.src || "/placeholder.svg"}
                  alt={selectedPhoto.caption}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Caption */}
              <motion.p
                key={selectedPhoto.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mt-6 text-2xl font-serif text-gold"
              >
                {selectedPhoto.caption}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
