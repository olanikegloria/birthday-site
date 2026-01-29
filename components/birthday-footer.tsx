"use client"

import { motion } from "framer-motion"
import { Heart } from "lucide-react"

export default function BirthdayFooter() {
  return (
    <footer className="py-12 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-pink/10 to-transparent" />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
      >
        <div className="flex justify-center items-center gap-2 mb-4">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY }}
          >
            <Heart className="text-pink w-5 h-5" fill="currentColor" />
          </motion.div>
          <span className="text-gold font-serif text-lg">Made with love</span>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 0.8, repeat: Number.POSITIVE_INFINITY, delay: 0.4 }}
          >
            <Heart className="text-rose w-5 h-5" fill="currentColor" />
          </motion.div>
        </div>
        
        <p className="text-cream/60 font-serif">
          Happy Birthday from yOlanike! 🎂
        </p>
        
        <div className="mt-6 flex justify-center gap-2">
          {["✨", "🎀", "💖", "🎂", "🌸", "✨"].map((emoji, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 1,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.1,
              }}
              className="text-2xl"
            >
              {emoji}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </footer>
  )
}
