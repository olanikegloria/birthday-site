"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import BirthdayCake from "./birthday-cake"
import Confetti from "./confetti"

export default function HeroSection() {
  const [candlesLit, setCandlesLit] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)

  const handleBlow = () => {
    if (candlesLit) {
      setCandlesLit(false)
      setShowConfetti(true)
      setTimeout(() => setShowConfetti(false), 5000)
    } else {
      setCandlesLit(true)
    }
  }

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-pink/5 to-background" />
      
      {/* Decorative circles */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY }}
        className="absolute top-20 left-10 w-64 h-64 bg-pink/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
        className="absolute bottom-20 right-10 w-80 h-80 bg-gold/15 rounded-full blur-3xl"
      />

      {/* Confetti */}
      {showConfetti && <Confetti />}

      <div className="relative z-10 text-center">
        {/* Birthday text */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-sans text-transparent bg-clip-text bg-gradient-to-r from-pink via-rose to-gold mb-4 text-balance">
            Happy Birthday
          </h1>
          <motion.h2
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-4xl md:text-6xl font-serif text-gold mb-2"
          >
            Halleluyah!
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-xl md:text-2xl text-cream/80 font-serif mt-4 mb-20"
          >
            Wishing you all the happiness in the world
          </motion.p>
        </motion.div>

        {/* Cake */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex justify-center"
        >
          <BirthdayCake onBlow={handleBlow} candlesLit={candlesLit} />
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12"
        >
          <p className="text-lg md:text-xl text-cream/60 font-serif">
            {candlesLit 
              ? "Make a wish and blow out the candles! 🎂" 
              : "Your wish will come true! 🌟"}
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
          className="flex flex-col items-center text-gold/60"
        >
          <span className="text-sm font-serif mb-2">Scroll for memories</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}
