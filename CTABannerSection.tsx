import React from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useData'

export function CTABannerSection() {
  const { settings } = useSiteSettings()

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-r from-yellow-600 via-orange-500 to-teal-600 rounded-3xl">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full opacity-30 animate-pulse" />
              <div className="absolute top-20 right-20 w-16 h-16 bg-white rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
              <div className="absolute bottom-10 left-1/3 w-24 h-24 bg-white rounded-full opacity-25 animate-pulse" style={{ animationDelay: '2s' }} />
              <div className="absolute bottom-20 right-10 w-12 h-12 bg-white rounded-full opacity-30 animate-pulse" style={{ animationDelay: '0.5s' }} />
            </div>
          </div>

          {/* Content */}
          <div className="relative z-10 px-8 py-16 md:px-16 md:py-20 text-center">
            <div className="max-w-4xl mx-auto">
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full backdrop-blur-sm mb-6">
                <Sparkles size={32} className="text-white" />
              </div>

              {/* Headline */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                Ready to Transform Your Business?
              </h2>

              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join the innovation revolution with MCK Group International. Let's build the future together with cutting-edge AI, Travel, and Technology solutions.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={scrollToContact}
                  className="group bg-white text-gray-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-white/25 transform hover:-translate-y-1 flex items-center space-x-2"
                >
                  <span>{settings.cta_button_text || 'Work With Us'}</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
                
                <button
                  onClick={() => {
                    const element = document.querySelector('#ventures')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="group bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all duration-300 flex items-center space-x-2"
                >
                  <span>Explore Ventures</span>
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-2xl font-bold text-white mb-1">10+</div>
                  <div className="text-white/80 text-sm">Active Ventures</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1">Global</div>
                  <div className="text-white/80 text-sm">Market Reach</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1">AI-First</div>
                  <div className="text-white/80 text-sm">Innovation</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-white mb-1">24/7</div>
                  <div className="text-white/80 text-sm">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}