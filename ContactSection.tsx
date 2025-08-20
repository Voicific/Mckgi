import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Loader, CheckCircle, AlertCircle } from 'lucide-react'
import { useSiteSettings, useContactForm } from '@/hooks/useData'

interface ContactFormData {
  name: string
  email: string
  company: string
  subject: string
  message: string
}

export function ContactSection() {
  const { settings } = useSiteSettings()
  const { submitForm, loading, success, error } = useContactForm()
  
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      await submitForm({
        name: formData.name,
        email: formData.email,
        company: formData.company || undefined,
        subject: formData.subject || undefined,
        message: formData.message
      })
      
      // Reset form on success
      setFormData({
        name: '',
        email: '',
        company: '',
        subject: '',
        message: ''
      })
    } catch (err) {
      // Error is handled by the hook
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      content: settings.contact_email || 'hello@mckgroup.international',
      link: `mailto:${settings.contact_email || 'hello@mckgroup.international'}`,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: settings.contact_phone || '+1 (555) 123-4567',
      link: `tel:${settings.contact_phone || '+1 (555) 123-4567'}`,
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: MapPin,
      title: 'Global Presence',
      content: 'Worldwide Operations',
      link: '#',
      color: 'from-purple-500 to-pink-500'
    }
  ]

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-yellow-100 to-teal-100 rounded-full px-4 py-2 mb-6">
            <Mail size={16} className="text-yellow-600" />
            <span className="text-sm font-medium text-gray-700">Get In Touch</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Let's Work <span className="bg-gradient-to-r from-yellow-600 to-teal-600 bg-clip-text text-transparent">Together</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Ready to innovate? We'd love to hear about your project and explore how we can help bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Connect With Our Team
              </h3>
              <p className="text-gray-600 mb-8">
                Our innovation experts are ready to discuss your needs and explore partnership opportunities across our diverse portfolio of AI, Travel, and Technology solutions.
              </p>
            </div>

            {/* Contact Methods */}
            <div className="space-y-6">
              {contactInfo.map((item) => {
                const IconComponent = item.icon
                
                return (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center`}>
                      <IconComponent size={20} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                      {item.link !== '#' ? (
                        <a 
                          href={item.link}
                          className="text-gray-600 hover:text-teal-600 transition-colors duration-200"
                        >
                          {item.content}
                        </a>
                      ) : (
                        <span className="text-gray-600">{item.content}</span>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Business Hours */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="font-semibold text-gray-900 mb-4">Business Hours</h4>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-4">
                All times are in local business hours. We respond to all inquiries within 24 hours.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your full name"
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    placeholder="your.email@company.com"
                    disabled={loading}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-700 mb-2">
                    Company
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    placeholder="Your company name"
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200"
                    disabled={loading}
                  >
                    <option value="">Select a topic</option>
                    <option value="Partnership Inquiry">Partnership Inquiry</option>
                    <option value="AI Solutions">AI Solutions</option>
                    <option value="Travel Technology">Travel Technology</option>
                    <option value="SaaS Development">SaaS Development</option>
                    <option value="E-commerce Solutions">E-commerce Solutions</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 resize-none"
                  placeholder="Tell us about your project, goals, and how we can help..."
                  disabled={loading}
                />
              </div>
              
              <button
                type="submit"
                disabled={loading || !formData.name || !formData.email || !formData.message}
                className="w-full bg-gradient-to-r from-yellow-600 to-teal-600 text-white px-6 py-4 rounded-lg font-semibold hover:from-yellow-700 hover:to-teal-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>

            {/* Success/Error Messages */}
            {success && (
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start space-x-3">
                <CheckCircle size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-green-800 font-medium">Message sent successfully!</p>
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              </div>
            )}
            
            {error && (
              <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                <AlertCircle size={20} className="text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 font-medium">Error sending message</p>
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}