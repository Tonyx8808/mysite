'use client'

import { useState, useEffect, useCallback, useLayoutEffect } from 'react'

import Loader from '@/components/Loader'
import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import Marquee from '@/components/Marquee'
import AboutSection from '@/components/AboutSection'
import ServicesSection from '@/components/ServicesSection'
import SkillsSection from '@/components/SkillsSection'
import AIExperienceSection from '@/components/AIExperienceSection'
import QuoteSection from '@/components/QuoteSection'
import Footer from '@/components/Footer'

import {
  initScrollReveal,
  initParallax,
  initHeroTilt,
  initCustomCursor,
  initSkillBars,
  initCounters,
  initOrbitTilt,
} from '@/hooks/effects'

export default function Home() {
  const [loaded, setLoaded] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  useLayoutEffect(() => {
    if (sessionStorage.getItem('skipHomeLoader') === '1') {
      sessionStorage.removeItem('skipHomeLoader')
      setLoaded(true)
      setShowLoader(false)
    }
  }, [])

  const handleLoaderDone = useCallback(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return

    initCustomCursor()
    initScrollReveal()
    initParallax()
    initHeroTilt()
    initSkillBars()
    initCounters()
    initOrbitTilt()
  }, [loaded])

  return (
    <>
      <div id="cursor" />
      <div id="cursor-dot" />

      {showLoader && <Loader onDone={handleLoaderDone} />}

      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        <Navbar />

        <main>
          <HeroSection />
          <Marquee />
          <AboutSection />
          <ServicesSection />
          <SkillsSection />
          <AIExperienceSection />
          <QuoteSection />
        </main>

        <Footer />
      </div>
    </>
  )
}
