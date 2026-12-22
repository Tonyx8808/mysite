'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'
import { initCustomCursor } from '@/hooks/effects'

export default function ContattiPage() {
  useEffect(() => {
    initCustomCursor()
  }, [])

  return (
    <>
      <div id="cursor" />
      <div id="cursor-dot" />
      <Navbar />
      <main>
        <ContactSection />
      </main>
      <Footer />
      <CookieBanner />
    </>
  )
}
