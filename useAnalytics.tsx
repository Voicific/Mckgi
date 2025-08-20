import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

interface AnalyticsContextType {
  trackEvent: (eventName: string, properties?: Record<string, any>) => void
  trackPageView: (page: string) => void
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined)

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    // Initialize analytics services
    initializeAnalytics()
  }, [])

  const initializeAnalytics = async () => {
    try {
      // Google Analytics 4
      const gaId = import.meta.env.VITE_GA_TRACKING_ID
      if (gaId && typeof window !== 'undefined') {
        // Load GA4
        const script = document.createElement('script')
        script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`
        script.async = true
        document.head.appendChild(script)

        // Initialize GA4
        ;(window as any).dataLayer = (window as any).dataLayer || []
        function gtag(...args: any[]) {
          ;(window as any).dataLayer.push(args)
        }
        ;(window as any).gtag = gtag
        gtag('js', new Date())
        gtag('config', gaId, {
          page_title: document.title,
          page_location: window.location.href
        })
      }

      // Hotjar
      const hotjarId = import.meta.env.VITE_HOTJAR_ID
      if (hotjarId && typeof window !== 'undefined') {
        ;(function(h: any, o: any, t: any, j: any, a?: any, r?: any) {
          h.hj = h.hj || function(...args: any[]) {
            ;(h.hj.q = h.hj.q || []).push(args)
          }
          h._hjSettings = { hjid: hotjarId, hjsv: 6 }
          a = o.getElementsByTagName('head')[0]
          r = o.createElement('script')
          r.async = 1
          r.src = t + h._hjSettings.hjid + j + h._hjSettings.hjsv
          a.appendChild(r)
        })(window, document, 'https://static.hotjar.com/c/hotjar-', '.js?sv=')
      }

      setIsInitialized(true)
    } catch (error) {
      console.error('Analytics initialization error:', error)
    }
  }

  const trackEvent = (eventName: string, properties: Record<string, any> = {}) => {
    if (!isInitialized) return

    try {
      // Google Analytics 4
      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('event', eventName, {
          ...properties,
          timestamp: new Date().toISOString()
        })
      }

      // Hotjar
      if (typeof window !== 'undefined' && (window as any).hj) {
        ;(window as any).hj('event', eventName)
      }

      // Custom tracking (could be sent to your own analytics endpoint)
      console.log('Analytics Event:', { eventName, properties })
    } catch (error) {
      console.error('Analytics tracking error:', error)
    }
  }

  const trackPageView = (page: string) => {
    if (!isInitialized) return

    try {
      // Google Analytics 4
      if (typeof window !== 'undefined' && (window as any).gtag) {
        ;(window as any).gtag('config', import.meta.env.VITE_GA_TRACKING_ID, {
          page_title: document.title,
          page_location: window.location.href,
          page_path: page
        })
      }

      console.log('Page view tracked:', page)
    } catch (error) {
      console.error('Page view tracking error:', error)
    }
  }

  return (
    <AnalyticsContext.Provider value={{ trackEvent, trackPageView }}>
      {children}
    </AnalyticsContext.Provider>
  )
}

export function useAnalytics() {
  const context = useContext(AnalyticsContext)
  if (context === undefined) {
    throw new Error('useAnalytics must be used within an AnalyticsProvider')
  }
  return context
}