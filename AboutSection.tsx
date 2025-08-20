import React from 'react'
import { Building2, Globe, Heart, TrendingUp } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useData'

export function AboutSection() {
  const { settings } = useSiteSettings()

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="relative">
              <div className="aspect-w-4 aspect-h-3 rounded-2xl overflow-hidden bg-gradient-to-br from-yellow-400 to-teal-600 p-1">
                <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-yellow-600 to-teal-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                      <Building2 size={40} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Global Innovation Hub</h3>
                    <p className="text-gray-600">Connecting AI, Travel, SaaS, and E-commerce solutions worldwide</p>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-yellow-400 rounded-full opacity-20 animate-pulse" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-teal-400 rounded-full opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-teal-100 rounded-full px-4 py-2">
                <Heart size={16} className="text-yellow-600" />
                <span className="text-sm font-medium text-gray-700">Built on Legacy</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                About <span className="bg-gradient-to-r from-yellow-600 to-teal-600 bg-clip-text text-transparent">MCK Group</span>
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                {settings.about_text || 'MCK Group International is named after the founder\'s children. Built on legacy and driven by innovation, we bring together AI, Travel, SaaS, and E-commerce solutions into one global ecosystem.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <TrendingUp size={16} className="text-yellow-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Innovation First</h4>
                    <p className="text-sm text-gray-600">Cutting-edge solutions for tomorrow's challenges</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Globe size={16} className="text-teal-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Global Impact</h4>
                    <p className="text-sm text-gray-600">Connecting businesses and people worldwide</p>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => {
                    const element = document.querySelector('#ventures')
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' })
                    }
                  }}
                  className="bg-gradient-to-r from-yellow-600 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-yellow-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Discover Our Ventures
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}