"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface CandleProps {
  isLit: boolean
  delay: number
}

function Candle({ isLit, delay }: CandleProps) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Flame */}
      <AnimatePresence>
        {isLit && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0, y: -20 }}
            transition={{ duration: 0.3, delay: delay * 0.1 }}
            className="absolute -top-8 flex flex-col items-center"
          >
            {/* Outer glow */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 0.3,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "reverse",
              }}
              className="absolute w-8 h-10 rounded-full bg-orange-400/30 blur-md"
            />
            {/* Inner flame */}
            <motion.div
              animate={{
                scaleY: [1, 1.1, 0.95, 1.05, 1],
                scaleX: [1, 0.95, 1.05, 0.98, 1],
              }}
              transition={{
                duration: 0.15,
                repeat: Number.POSITIVE_INFINITY,
                repeatType: "mirror",
              }}
              className="relative w-4 h-6"
            >
              {/* Outer orange flame */}
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500 via-orange-400 to-yellow-300 rounded-full rounded-t-[80%]" 
                style={{ clipPath: "ellipse(50% 70% at 50% 70%)" }}
              />
              {/* Inner yellow core */}
              <motion.div
                animate={{
                  scaleY: [1, 0.9, 1.1, 1],
                }}
                transition={{
                  duration: 0.2,
                  repeat: Number.POSITIVE_INFINITY,
                }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-4 bg-gradient-to-t from-yellow-200 via-yellow-100 to-white rounded-full rounded-t-[80%]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Candle stick */}
      <div className="w-2 h-10 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500 rounded-t-sm shadow-lg">
        {/* Candle highlight */}
        <div className="absolute left-0 w-0.5 h-full bg-pink-200/50 rounded-t-sm" />
      </div>
      
      {/* Candle holder */}
      <div className="w-4 h-1.5 bg-gold rounded-b-sm shadow-md" />
    </div>
  )
}

interface BirthdayCakeProps {
  onBlow: () => void
  candlesLit: boolean
}

export default function BirthdayCake({ onBlow, candlesLit }: BirthdayCakeProps) {
  const [sparkles, setSparkles] = useState<{ id: number; x: number; y: number }[]>([])

  useEffect(() => {
    if (!candlesLit) {
      // Create celebration sparkles when candles are blown
      const newSparkles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      }))
      setSparkles(newSparkles)
      setTimeout(() => setSparkles([]), 2000)
    }
  }, [candlesLit])

  return (
    <div className="relative">
      {/* Celebration sparkles */}
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              y: [0, -50],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute text-2xl"
            style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%` }}
          >
            ✨
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Cake glow effect */}
      {candlesLit && (
        <motion.div
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 1,
            repeat: Number.POSITIVE_INFINITY,
          }}
          className="absolute -inset-8 bg-orange-400/20 rounded-full blur-3xl"
        />
      )}

      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1, bounce: 0.4 }}
        className="relative"
      >
        {/* Candles */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex gap-4 z-10">
          {[0, 1, 2, 3, 4].map((i) => (
            <Candle key={i} isLit={candlesLit} delay={i} />
          ))}
        </div>

        {/* Cake container */}
        <div className="relative">
          {/* Top tier - small */}
          <div className="relative mx-auto w-32 h-16 mb-0">
            <div className="absolute inset-0 bg-gradient-to-b from-pink-200 via-pink-300 to-pink-400 rounded-t-lg shadow-lg" />
            {/* Frosting drips */}
            <div className="absolute -bottom-2 left-2 w-4 h-6 bg-cream rounded-b-full" />
            <div className="absolute -bottom-3 left-8 w-3 h-5 bg-cream rounded-b-full" />
            <div className="absolute -bottom-2 right-4 w-4 h-4 bg-cream rounded-b-full" />
            <div className="absolute -bottom-4 right-10 w-3 h-6 bg-cream rounded-b-full" />
            {/* Top frosting */}
            <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-cream to-pink-100 rounded-t-lg" />
            {/* Decorative dots */}
            <div className="absolute top-5 left-4 w-2 h-2 bg-gold rounded-full shadow-sm" />
            <div className="absolute top-6 left-10 w-1.5 h-1.5 bg-rose rounded-full" />
            <div className="absolute top-5 right-4 w-2 h-2 bg-gold rounded-full shadow-sm" />
            <div className="absolute top-6 right-10 w-1.5 h-1.5 bg-rose rounded-full" />
          </div>

          {/* Middle tier */}
          <div className="relative mx-auto w-48 h-20 -mt-1">
            <div className="absolute inset-0 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500 rounded-lg shadow-lg" />
            {/* Frosting drips */}
            <div className="absolute -bottom-3 left-4 w-5 h-7 bg-gold/80 rounded-b-full" />
            <div className="absolute -bottom-4 left-12 w-4 h-6 bg-gold/80 rounded-b-full" />
            <div className="absolute -bottom-2 left-20 w-3 h-5 bg-gold/80 rounded-b-full" />
            <div className="absolute -bottom-3 right-6 w-5 h-6 bg-gold/80 rounded-b-full" />
            <div className="absolute -bottom-4 right-14 w-4 h-7 bg-gold/80 rounded-b-full" />
            {/* Decorative swirls */}
            <div className="absolute top-3 left-6 w-3 h-3 border-2 border-cream rounded-full" />
            <div className="absolute top-8 left-16 w-2 h-2 bg-cream rounded-full" />
            <div className="absolute top-4 right-8 w-3 h-3 border-2 border-cream rounded-full" />
            <div className="absolute top-10 right-16 w-2 h-2 bg-cream rounded-full" />
            {/* Gold ribbon */}
            <div className="absolute bottom-3 left-0 right-0 h-3 bg-gradient-to-r from-gold via-yellow-300 to-gold opacity-80" />
          </div>

          {/* Bottom tier - large */}
          <div className="relative mx-auto w-64 h-24 -mt-1">
            <div className="absolute inset-0 bg-gradient-to-b from-pink-400 via-pink-500 to-pink-600 rounded-lg rounded-b-xl shadow-xl" />
            {/* Decorative roses */}
            <div className="absolute top-4 left-6 w-5 h-5 bg-rose rounded-full shadow-inner">
              <div className="absolute inset-1 bg-pink-200 rounded-full" />
            </div>
            <div className="absolute top-10 left-14 w-4 h-4 bg-cream rounded-full" />
            <div className="absolute top-5 right-8 w-5 h-5 bg-rose rounded-full shadow-inner">
              <div className="absolute inset-1 bg-pink-200 rounded-full" />
            </div>
            <div className="absolute top-12 right-16 w-4 h-4 bg-cream rounded-full" />
            {/* Pearl decorations */}
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-2 h-2 bg-cream rounded-full shadow-sm" />
              ))}
            </div>
            {/* Gold ribbon */}
            <div className="absolute top-2 left-0 right-0 h-2 bg-gradient-to-r from-gold via-yellow-200 to-gold opacity-70" />
          </div>

          {/* Cake plate */}
          <div className="relative mx-auto w-72 h-4 -mt-0.5">
            <div className="absolute inset-0 bg-gradient-to-b from-gold via-yellow-400 to-gold rounded-b-xl shadow-lg" />
            <div className="absolute top-0 left-0 right-0 h-1 bg-yellow-200/50" />
          </div>
          
          {/* Plate shadow */}
          <div className="mx-auto w-64 h-2 bg-black/20 rounded-full blur-sm mt-1" />
        </div>
      </motion.div>

      {/* Blow button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className={`mt-8 px-8 py-4 rounded-full font-serif text-xl shadow-lg transition-all duration-300 cursor-pointer z-20 relative ${
          candlesLit
            ? "bg-gradient-to-r from-pink to-rose text-cream hover:shadow-pink/50 hover:shadow-xl"
            : "bg-gradient-to-r from-gold to-yellow-400 text-background"
        }`}
        onMouseDown={(e) => {
          e.preventDefault()
          onBlow()
        }}
      >
        {candlesLit ? "Blow the Candles!" : "Light Again!"}
      </motion.button>
    </div>
  )
}
