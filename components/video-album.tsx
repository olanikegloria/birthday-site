'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

interface Video {
  id: string
  fileId: string
  title: string
  caption: string
}

// Google Drive video file IDs from the shared folder

const videos: Video[] = [

  {
    id: '2',
    fileId: '1cUL1tcyyB6SYoy8rZ4HD6bamW_eyxD99',
    title: 'Video 2',
    caption: "Halleluyah's hair video",
  },
  {
    id: '3',
    fileId: '1hxHfxdOd4PpOZqlkcmcxcKMAJVWmDyLY',
    title: 'Video 3',
    caption: "Halleluyah's OOTD",
  },
  {
    id: '4',
    fileId: '1P_SlfnToBMVbytdynxhrLVqlP-mQN4NM',
    title: 'Video 4',
    caption: 'Another beautiful hair video',
  },
  {
    id: '5',
    fileId: '15vTPZ7uztVDJlGtEO2y-piH6CYnyI5VM',
    title: 'Special Moment',
    caption: 'Halleluyah and Olanike Classic moment',
  },
  {
    id: '6',
    fileId: '18Rp3RbabVgqa3V_sGqDIgQmYdVh9xRoF',
    title: 'Video 2',
    caption: 'Slaying Video',
  },
  
  {
    id: '8',
    fileId: '1B61CKgUxR17S3rYG0Hh-_DYRJhOty9X2',
    title: 'Video 4',
    caption: 'Another Halleluyah and Olanike moment',
  },
  {
    id: '9',
    fileId: '1BX3V1ezppZ1slDovUBvLBG5lgS89FVP1',
    title: 'Special Moment',
    caption: 'Our swing special moment',
  },
  {
    id: '10',
    fileId: '1Cqg7e7LHps62R57cfSZtert8DBzRjEsu',
    title: 'Video 2',
    caption: 'just a chaotic memory',
  },
  {
    id: '11',
    fileId: '1K0KQbHpA8Bu2cXTV0Blzb1K9QLkZWQyC',
    title: 'Video 3',
    caption: 'Beautiful moments',
  },

  {
    id: '13',
    fileId: '1T_3a7E_m7yfqC0okzB__ZV9QbZeVwuAA',
    title: 'Special Moment',
    caption: 'Top Dancers',
  },
  {
    id: '14',
    fileId: '1X3e_BOi8DG_t_Zuizm8-QD_D3C-OVlGW',
    title: 'Video 2',
    caption: 'Feeling Our self ',
  },
  {
    id: '15',
    fileId: '1iDrQRcZfv5xyei_ej5s-0QtjdZeGvgWA',
    title: 'Video 3',
    caption: 'Beautiful Girlll Osheyyyy',
  },
  {
    id: '16',
    fileId: '1kh7RPwKeCVVUtdvCTfFBwvEUOG0cDbng',
    title: 'Video 4',
    caption: 'Swing, SWing Swing',
  },
  {
    id: '17',
    fileId: '1lj5vfVOxZi-MxEvrw8F-0OLnEP_upquU',
    title: 'Special Moment',
    caption: 'swing again',
  },
  {
    id: '18',
    fileId: '1sJT8yy5R15l3IWv3ax986HpaWUaCzH4L',
    title: 'Video 2',
    caption: 'fake vloggers',
  },
  {
    id: '19',
    fileId: '1tr8uFUh-KqOEbsFrTwO7l8vjAgOebQre',
    title: 'Video 3',
    caption: 'Gorgeous Babyy',
  },
    {
    id: '12',
    fileId: '1OIu8004CLi3aZ2BOUZJ5lk2xzrn0IgRn',
    title: 'Video 4',
    caption: 'NIIT days, how can I make an album and not put David in it',
  },
]

export default function VideoAlbum() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const openLightbox = (video: Video, index: number) => {
    setSelectedVideo(video)
    setCurrentIndex(index)
  }

  const closeLightbox = () => setSelectedVideo(null)

  const nextVideo = () => {
    const newIndex = (currentIndex + 1) % videos.length
    setCurrentIndex(newIndex)
    setSelectedVideo(videos[newIndex])
  }

  const prevVideo = () => {
    const newIndex = (currentIndex - 1 + videos.length) % videos.length
    setCurrentIndex(newIndex)
    setSelectedVideo(videos[newIndex])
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
        <h2 className="text-4xl md:text-5xl font-sans text-gold mb-4">Video Memories</h2>
        <p className="font-serif text-2xl text-pink">Watch our beautiful moments together</p>
      </motion.div>

      {/* Video Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, rotate: index % 2 === 0 ? 2 : -2 }}
            onClick={() => openLightbox(video, index)}
            className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group shadow-lg shadow-pink/20"
          >
            {/* Decorative frame */}
            <div className="absolute inset-0 border-4 border-gold/30 rounded-xl z-10 pointer-events-none" />
            <div className="absolute inset-2 border-2 border-cream/20 rounded-lg z-10 pointer-events-none" />

            {/* Video thumbnail placeholder with play button */}
            <div className="w-full h-full bg-gradient-to-br from-pink/40 via-rose/30 to-gold/40 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.2 }}
                className="relative z-20"
              >
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center shadow-lg">
                  <svg
                    className="w-8 h-8 text-background ml-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                  </svg>
                </div>
              </motion.div>
            </div>

            {/* Hover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent flex items-end justify-center p-4 z-20"
            >
              <p className="text-cream font-serif text-lg text-center">{video.caption}</p>
            </motion.div>

            {/* Corner decorations */}
            <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-gold/50 rounded-tl z-10" />
            <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-gold/50 rounded-tr z-10" />
            <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-gold/50 rounded-bl z-10" />
            <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-gold/50 rounded-br z-10" />
          </motion.div>
        ))}
      </div>

      {/* Setup instructions */}
      {/* <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mt-12 p-6 bg-pink/10 border border-gold/30 rounded-xl max-w-2xl mx-auto"
      >
        <p className="text-cream/80 font-serif text-lg mb-4">
          To add your Google Drive videos:
        </p>
        <ol className="text-cream/70 font-serif text-sm space-y-2 text-left inline-block">
          <li>1. Right-click each video in your Google Drive folder and select "Get link"</li>
          <li>2. Copy the file ID from the URL (the long string between /d/ and /)</li>
          <li>3. Add the file IDs to the videos array in /components/video-album.tsx</li>
        </ol>
      </motion.div> */}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedVideo && selectedVideo.fileId && (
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
                onClick={(e) => {
                  e.stopPropagation()
                  prevVideo()
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-gold/80 hover:bg-gold text-background p-2 rounded-full transition-colors z-10"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  nextVideo()
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-gold/80 hover:bg-gold text-background p-2 rounded-full transition-colors z-10"
              >
                <ChevronRight size={24} />
              </button>

              {/* Video player */}
              <div className="relative aspect-video rounded-2xl overflow-hidden border-4 border-gold/30 shadow-2xl">
                <iframe
                  src={`https://drive.google.com/file/d/${selectedVideo.fileId}/preview`}
                  className="w-full h-full"
                  allow="autoplay"
                  title={selectedVideo.title}
                />
              </div>

              {/* Caption */}
              <motion.p
                key={selectedVideo.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mt-6 text-2xl font-serif text-gold"
              >
                {selectedVideo.caption}
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
