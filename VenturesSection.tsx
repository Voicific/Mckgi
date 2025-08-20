import React from 'react'
import { ExternalLink, ArrowRight, Bot, Plane, Zap, Package } from 'lucide-react'
import { useVentures } from '@/hooks/useData'

const categoryIcons = {
  'AI': Bot,
  'Travel': Plane,
  'SaaS': Zap,
  'E-commerce': Package,
  'Newsletter': Package
}

const categoryColors = {
  'AI': 'from-blue-500 to-purple-600',
  'Travel': 'from-green-500 to-blue-600',
  'SaaS': 'from-orange-500 to-red-600',
  'E-commerce': 'from-pink-500 to-rose-600',
  'Newsletter': 'from-indigo-500 to-purple-600'
}

export function VenturesSection() {
  const { ventures, loading, error } = useVentures()

  if (loading) {
    return (
      <section id="ventures" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/3 mx-auto mb-4" />
            <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6">
                  <div className="h-12 bg-gray-300 rounded mb-4" />
                  <div className="h-6 bg-gray-300 rounded mb-2" />
                  <div className="h-16 bg-gray-300 rounded mb-4" />
                  <div className="h-10 bg-gray-300 rounded" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (error) {
    return (
      <section id="ventures" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-red-600">Error loading ventures: {error}</p>
        </div>
      </section>
    )
  }

  return (
    <section id="ventures" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-teal-100 rounded-full px-4 py-2 mb-6">
            <Zap size={16} className="text-yellow-600" />
            <span className="text-sm font-medium text-gray-700">Our Portfolio</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Innovative <span className="bg-gradient-to-r from-yellow-600 to-teal-600 bg-clip-text text-transparent">Ventures</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Discover our diverse portfolio of cutting-edge companies spanning AI, Travel, SaaS, and E-commerce solutions.
          </p>
        </div>

        {/* Ventures Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ventures.map((venture) => {
            const IconComponent = categoryIcons[venture.category as keyof typeof categoryIcons] || Bot
            const colorClass = categoryColors[venture.category as keyof typeof categoryColors] || 'from-gray-500 to-gray-600'
            
            return (
              <div
                key={venture.id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
              >
                {/* Header */}
                <div className={`bg-gradient-to-r ${colorClass} p-6 text-white relative overflow-hidden`}>
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                        <IconComponent size={24} className="text-white" />
                      </div>
                      <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                        {venture.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{venture.name}</h3>
                  </div>
                  
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {venture.short_description}
                  </p>
                  
                  {/* Action */}
                  <div className="flex items-center justify-between">
                    {venture.website_url ? (
                      <a
                        href={venture.website_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-semibold transition-colors duration-200"
                      >
                        <span>Visit Site</span>
                        <ExternalLink size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform duration-200" />
                      </a>
                    ) : (
                      <button className="inline-flex items-center space-x-2 text-teal-600 hover:text-teal-700 font-semibold transition-colors duration-200">
                        <span>Learn More</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
                      </button>
                    )}
                    
                    {venture.featured && (
                      <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-bold px-2 py-1 rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Innovate Together?
            </h3>
            <p className="text-gray-600 mb-6">
              Join our ecosystem of innovation and be part of the future of AI, Travel, and Technology.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' })
                }
              }}
              className="bg-gradient-to-r from-yellow-600 to-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-yellow-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Start Your Journey
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}