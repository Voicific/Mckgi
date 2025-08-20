import React from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { HeroSection } from './components/sections/HeroSection'
import { AboutSection } from './components/sections/AboutSection'
import { VenturesSection } from './components/sections/VenturesSection'
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection'
import { NewsSection } from './components/sections/NewsSection'
import { CTABannerSection } from './components/sections/CTABannerSection'
import { ContactSection } from './components/sections/ContactSection'
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <VenturesSection />
        <WhyChooseUsSection />
        <NewsSection />
        <CTABannerSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App