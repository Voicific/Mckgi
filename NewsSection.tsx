import React, { useState } from 'react'
import { Newspaper, ArrowRight, ExternalLink, Mail } from 'lucide-react'
import { useNewsletters, useNewsletterSubscription } from '@/hooks/useData'

export function NewsSection() {
  const { newsletters, loading, error } = useNewsletters()
  const { subscribe, loading: subscribing, success, error: subscribeError } = useNewsletterSubscription()
  const [email, setEmail] = useState('')
  const [selectedNewsletter, setSelectedNewsletter] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    
    try {
      await subscribe(email, selectedNewsletter || undefined)
      setEmail('')
      setSelectedNewsletter('')
    } catch (err) {
      // Error is handled by the hook
    }
  }

  if (loading) {
    return (
      <section id="news" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/3 mx-auto mb-4" />
            <div className="h-4 bg-gray-300 rounded w-1/2 mx-auto mb-12" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="bg-white rounded-xl p-6">
                  <div className="h-48 bg-gray-300 rounded mb-4" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="news" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-teal-100 rounded-full px-4 py-2 mb-6">
            <Newspaper size={16} className="text-yellow-600" />
            <span className="text-sm font-medium text-gray-700">Stay Updated</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            News & <span className="bg-gradient-to-r from-yellow-600 to-teal-600 bg-clip-text text-transparent">Updates</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest insights from our newsletters covering AI innovation, market trends, and industry developments.
          </p>
        </div>

        {/* Newsletters Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {newsletters.map((newsletter) => (
            <div
              key={newsletter.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
                      <Newspaper size={24} className="text-white" />
                    </div>
                    {newsletter.featured && (
                      <span className="text-xs font-medium bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{newsletter.name}</h3>
                </div>
                
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16" />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {newsletter.description}
                </p>
                
                {/* Action */}
                <div className="flex items-center justify-between">
                  {newsletter.subscribe_url ? (
                    <a
                      href={newsletter.subscribe_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-600 to-teal-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-yellow-700 hover:to-teal-700 transition-all duration-300"
                    >
                      <span>Subscribe</span>
                      <ExternalLink size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                    </a>
                  ) : (
                    <button 
                      onClick={() => setSelectedNewsletter(newsletter.id)}
                      className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-600 to-teal-600 text-white px-4 py-2 rounded-lg font-semibold hover:from-yellow-700 hover:to-teal-700 transition-all duration-300"
                    >
                      <span>Subscribe</span>
                      <Mail size={16} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Subscription Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-yellow-600 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={28} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Subscribe to Our Newsletter
            </h3>
            <p className="text-gray-600">
              Get the latest updates on AI innovation, travel technology, and industry insights delivered to your inbox.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="space-y-4">
            <div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                disabled={subscribing}
              />
            </div>
            
            {newsletters.length > 1 && (
              <div>
                <select
                  value={selectedNewsletter}
                  onChange={(e) => setSelectedNewsletter(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                  disabled={subscribing}
                >
                  <option value="">All Updates</option>
                  {newsletters.map((newsletter) => (
                    <option key={newsletter.id} value={newsletter.id}>
                      {newsletter.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
            
            <button
              type="submit"
              disabled={subscribing || !email}
              className="w-full bg-gradient-to-r from-yellow-600 to-teal-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-yellow-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {subscribing ? 'Subscribing...' : 'Subscribe Now'}
            </button>
          </form>

          {/* Success/Error Messages */}
          {success && (
            <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg text-green-700">
              {success}
            </div>
          )}
          
          {subscribeError && (
            <div className="mt-4 p-3 bg-red-100 border border-red-300 rounded-lg text-red-700">
              {subscribeError}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}