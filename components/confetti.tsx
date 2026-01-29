"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface ConfettiPiece {
  id: number
  x: number
  color: string
  delay: number
  duration: number
  rotation: number
  size: number
  shape: "circle" | "square" | "star" | "heart"
}

const colors = [
  "bg-pink",
  "bg-gold",
  "bg-rose",
  "bg-cream",
  "bg-yellow-300",
  "bg-pink-300",
  "bg-amber-400",
]

export default function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])

  useEffect(() => {
    const shapes: ConfettiPiece["shape"][] = ["circle", "square", "star", "heart"]
    const newPieces: ConfettiPiece[] = Array.from({ length: 100 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 0.5,
      duration: 2 + Math.random() * 2,
      rotation: Math.random() * 720 - 360,
      size: 8 + Math.random() * 12,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }))
    setPieces(newPieces)
  }, [])

  const renderShape = (piece: ConfettiPiece) => {
    switch (piece.shape) {
      case "circle":
        return (
          <div
            className={`${piece.color} rounded-full`}
            style={{ width: piece.size, height: piece.size }}
          />
        )
      case "square":
        return (
          <div
            className={`${piece.color} rounded-sm`}
            style={{ width: piece.size, height: piece.size }}
          />
        )
      case "star":
        return (
          <svg
            width={piece.size}
            height={piece.size}
            viewBox="0 0 24 24"
            className={piece.color.replace("bg-", "text-")}
          >
            <path
              fill="currentColor"
              d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z"
            />
          </svg>
        )
      case "heart":
        return (
          <svg
            width={piece.size}
            height={piece.size}
            viewBox="0 0 24 24"
            className={piece.color.replace("bg-", "text-")}
          >
            <path
              fill="currentColor"
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        )
    }
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{
            y: -20,
            x: `${piece.x}vw`,
            rotate: 0,
            opacity: 1,
          }}
          animate={{
            y: "110vh",
            rotate: piece.rotation,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: "linear",
          }}
          className="absolute"
        >
          {renderShape(piece)}
        </motion.div>
      ))}
    </div>
  )
}
