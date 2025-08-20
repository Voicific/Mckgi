import React from 'react'
import { Mail, Phone, Linkedin, Twitter, Instagram, ExternalLink } from 'lucide-react'
import { useSiteSettings } from '@/hooks/useData'

export function Footer() {
  const { settings } = useSiteSettings()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Ventures', href: '#ventures' },
    { name: 'News', href: '#news' },
    { name: 'Contact', href: '#contact' }
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div className="md:col-span-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-teal-400 bg-clip-text text-transparent mb-4">
              MCK Group International
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              {settings.about_text || 'MCK Group International is named after the founder\'s children. Built on legacy and driven by innovation, we bring together AI, Travel, SaaS, and E-commerce solutions into one global ecosystem.'}
            </p>
            <div className="space-y-2">
              {settings.contact_email && (
                <div className="flex items-center space-x-3">
                  <Mail size={16} className="text-teal-400" />
                  <a 
                    href={`mailto:${settings.contact_email}`}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {settings.contact_email}
                  </a>
                </div>
              )}
              {settings.contact_phone && (
                <div className="flex items-center space-x-3">
                  <Phone size={16} className="text-teal-400" />
                  <a 
                    href={`tel:${settings.contact_phone}`}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {settings.contact_phone}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-gray-300 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {settings.social_linkedin && (
                <a
                  href={settings.social_linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  <Linkedin size={20} />
                </a>
              )}
              {settings.social_twitter && (
                <a
                  href={settings.social_twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  <Twitter size={20} />
                </a>
              )}
              {settings.social_instagram && (
                <a
                  href={settings.social_instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors duration-200"
                >
                  <Instagram size={20} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} MCK Group International. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}