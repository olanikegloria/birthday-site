"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface Balloon {
  id: number
  x: number
  delay: number
  duration: number
  color: string
  size: number
}

const balloonColors = [
  "from-pink-400 to-pink-600",
  "from-gold to-yellow-500",
  "from-rose to-pink-500",
  "from-amber-300 to-orange-400",
  "from-pink-300 to-rose",
  "from-yellow-200 to-gold",
  "from-fuchsia-400 to-pink-500",
  "from-amber-200 to-yellow-400",
]

export default function FloatingBalloons() {
  const [balloons, setBalloons] = useState<Balloon[]>([])

  useEffect(() => {
    const initialBalloons: Balloon[] = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 15 + Math.random() * 10,
      color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
      size: 40 + Math.random() * 30,
    }))
    setBalloons(initialBalloons)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          initial={{ y: "110vh", x: `${balloon.x}vw` }}
          animate={{
            y: "-20vh",
            x: [
              `${balloon.x}vw`,
              `${balloon.x + (Math.random() - 0.5) * 10}vw`,
              `${balloon.x + (Math.random() - 0.5) * 10}vw`,
              `${balloon.x}vw`,
            ],
          }}
          transition={{
            duration: balloon.duration,
            delay: balloon.delay,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
            x: {
              duration: balloon.duration,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            },
          }}
          className="absolute"
        >
          {/* Balloon */}
          <motion.div
            animate={{
              rotate: [-5, 5, -5],
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="relative"
          >
            {/* Balloon body */}
            <div
              className={`bg-gradient-to-br ${balloon.color} rounded-full shadow-lg relative`}
              style={{
                width: balloon.size,
                height: balloon.size * 1.2,
                borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%",
              }}
            >
              {/* Shine effect */}
              <div
                className="absolute bg-white/40 rounded-full"
                style={{
                  width: balloon.size * 0.25,
                  height: balloon.size * 0.35,
                  top: balloon.size * 0.15,
                  left: balloon.size * 0.2,
                }}
              />
              {/* Secondary shine */}
              <div
                className="absolute bg-white/20 rounded-full"
                style={{
                  width: balloon.size * 0.1,
                  height: balloon.size * 0.15,
                  top: balloon.size * 0.55,
                  left: balloon.size * 0.6,
                }}
              />
            </div>
            
            {/* Balloon tie */}
            <div
              className="absolute left-1/2 -translate-x-1/2 w-0 h-0"
              style={{
                bottom: -8,
                borderLeft: "6px solid transparent",
                borderRight: "6px solid transparent",
                borderTop: "10px solid",
                borderTopColor: balloon.color.includes("pink") ? "#f472b6" : 
                                balloon.color.includes("gold") ? "#fbbf24" : 
                                balloon.color.includes("rose") ? "#fb7185" : "#fcd34d",
              }}
            />
            
            {/* String */}
            <motion.svg
              className="absolute left-1/2 -translate-x-1/2"
              style={{ top: balloon.size * 1.2 + 2 }}
              width="20"
              height="80"
              viewBox="0 0 20 80"
              animate={{
                d: [
                  "M 10 0 Q 15 20 10 40 Q 5 60 10 80",
                  "M 10 0 Q 5 20 10 40 Q 15 60 10 80",
                ],
              }}
            >
              <motion.path
                d="M 10 0 Q 15 20 10 40 Q 5 60 10 80"
                stroke="currentColor"
                strokeWidth="1"
                fill="none"
                className="text-gold/60"
                animate={{
                  d: [
                    "M 10 0 Q 15 20 10 40 Q 5 60 10 80",
                    "M 10 0 Q 5 20 10 40 Q 15 60 10 80",
                  ],
                }}
                transition={{
                  duration: 3,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            </motion.svg>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
