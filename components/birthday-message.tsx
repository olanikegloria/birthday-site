"use client"

import { motion } from "framer-motion"
import { Heart, Sparkles, Star } from "lucide-react"

export default function BirthdayMessage() {
  return (
    <section className="py-20 px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-pink/5 to-transparent" />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        viewport={{ once: true }}
        className="absolute top-10 left-1/4 text-gold"
      >
        <Star size={40} fill="currentColor" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="absolute bottom-10 right-1/4 text-pink"
      >
        <Heart size={50} fill="currentColor" />
      </motion.div>

      <div className="max-w-4xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold" />
            <Sparkles className="text-gold" size={24} />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <h2 className="text-4xl md:text-5xl font-sans text-gold mb-8">A Special Message For You</h2>
          
          {/* Message card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="relative bg-gradient-to-br from-card via-card to-pink/10 rounded-3xl p-8 md:p-12 shadow-2xl shadow-pink/10 border border-gold/20"
          >
            {/* Corner decorations */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-gold/40 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/40 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/40 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-gold/40 rounded-br-lg" />

            <p className="text-xl md:text-2xl font-serif text-cream/90 leading-relaxed mb-6">
              {"\""}On your special day, I want you to know how much you mean to me. 
              You{"'"}re not just my best person – you{"'"}re my person, my confidant, 
              and the sister I chose for myself.{"\""}
            </p>
            
            <p className="text-lg md:text-xl font-serif text-cream/80 leading-relaxed mb-6">
              Through every laugh, every adventure – you{"'"}ve been there. 
              May this year bring you endless joy, incredible adventures, and all the love 
              your beautiful heart deserves.
            </p>

            <p className="text-xl md:text-2xl font-serif text-pink italic">
              Happy Birthday, Beautiful! 
            </p>
            
            <div className="flex justify-center mt-6">
              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                <Heart className="text-rose" size={32} fill="currentColor" />
              </motion.div>
            </div>

            <p className="text-lg font-serif text-gold mt-4">
              With all my love,
              <br />
              <span className="text-2xl">Your sister from another mother</span>
            </p>
          </motion.div>

          {/* Decorative line */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-pink" />
            <Heart className="text-pink" size={20} fill="currentColor" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-pink" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
