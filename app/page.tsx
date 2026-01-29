"use client"

import FloatingBalloons from "@/components/floating-balloons"
import Sparkles from "@/components/sparkles"
import HeroSection from "@/components/hero-section"
import BirthdayMessage from "@/components/birthday-message"
import VideoAlbum from "@/components/video-album"
import BirthdayFooter from "@/components/birthday-footer"

export default function BirthdayPage() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      {/* Floating decorations */}
      <FloatingBalloons />
      <Sparkles />
      
      {/* Main content */}
      <HeroSection />
      <BirthdayMessage />
      <VideoAlbum />
      <BirthdayFooter />
    </main>
  )
}
