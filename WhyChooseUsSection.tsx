import React from 'react'
import { Globe, Zap, Plane, Shield, Award, TrendingUp, Users, Clock } from 'lucide-react'

const features = [
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Our solutions span across continents, connecting businesses and people worldwide with innovative technology.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Zap,
    title: 'AI Innovation',
    description: 'Cutting-edge artificial intelligence solutions that transform how businesses operate and serve customers.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Plane,
    title: 'Travel Expertise',
    description: 'Deep industry knowledge in travel technology, from booking systems to intelligent travel assistance.',
    color: 'from-green-500 to-emerald-500'
  },
  {
    icon: Shield,
    title: 'Legacy + Trust',
    description: 'Built on family values and decades of experience, ensuring reliable and trustworthy solutions.',
    color: 'from-orange-500 to-red-500'
  }
]

const stats = [
  {
    icon: Award,
    number: '10+',
    label: 'Active Ventures',
    description: 'Innovative companies across multiple industries'
  },
  {
    icon: TrendingUp,
    number: '4',
    label: 'Core Industries',
    description: 'AI, Travel, SaaS, and E-commerce solutions'
  },
  {
    icon: Users,
    number: '100K+',
    label: 'Users Served',
    description: 'Customers worldwide using our solutions'
  },
  {
    icon: Clock,
    number: '24/7',
    label: 'Innovation',
    description: 'Continuous development and improvement'
  }
]

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-teal-100 rounded-full px-4 py-2 mb-6">
            <Shield size={16} className="text-yellow-600" />
            <span className="text-sm font-medium text-gray-700">Why Choose Us</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Makes Us <span className="bg-gradient-to-r from-yellow-600 to-teal-600 bg-clip-text text-transparent">Different</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We combine family values with cutting-edge innovation to deliver solutions that truly make a difference.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature) => {
            const IconComponent = feature.icon
            
            return (
              <div
                key={feature.title}
                className="group bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 hover:border-transparent transform hover:-translate-y-2"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent size={28} className="text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-3xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Our Impact by the Numbers
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Real results from our commitment to innovation and excellence across all our ventures.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const IconComponent = stat.icon
              
              return (
                <div key={stat.label} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-teal-400 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent size={24} className="text-gray-900" />
                  </div>
                  
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  
                  <div className="text-lg font-semibold text-gray-300 mb-1">
                    {stat.label}
                  </div>
                  
                  <div className="text-sm text-gray-400">
                    {stat.description}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Testimonial */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-yellow-50 to-teal-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              "Innovation is not just what we do, it's who we are."
            </div>
            <p className="text-lg text-gray-600 mb-4">
              Built on the foundation of family values and driven by the vision of creating meaningful change through technology.
            </p>
            <div className="text-sm font-medium text-gray-500">
              — MCK Group International
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}