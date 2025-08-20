import { useState, useEffect } from 'react'
import { supabase, type Venture, type NewsArticle, type SiteSetting, type Newsletter } from '@/lib/supabase'
import { mockVentures, mockNews, mockNewsletters, mockSiteSettings } from '@/data/mockData'

// Hook for fetching ventures
export function useVentures() {
  const [ventures, setVentures] = useState<Venture[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchVentures() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('ventures')
          .select('*')
          .eq('is_active', true)
          .order('sort_order', { ascending: true })

        if (error) throw error
        setVentures(data || [])
      } catch (err) {
        // Use mock data when Supabase is not connected
        console.warn('Supabase not connected, using mock data:', err)
        setVentures(mockVentures)
        setError(null)
      } finally {
        setLoading(false)
      }
    }

    fetchVentures()
  }, [])

  return { ventures, loading, error }
}

// Hook for fetching featured ventures
export function useFeaturedVentures() {
  const [ventures, setVentures] = useState<Venture[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchFeaturedVentures() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('ventures')
          .select('*')
          .eq('is_active', true)
          .eq('featured', true)
          .order('sort_order', { ascending: true })

        if (error) throw error
        setVentures(data || [])
      } catch (err) {
        // Use mock data when Supabase is not connected
        console.warn('Supabase not connected, using mock data:', err)
        const featuredVentures = mockVentures.filter(v => v.featured)
        setVentures(featuredVentures)
        setError(null)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedVentures()
  }, [])

  return { ventures, loading, error }
}

// Hook for fetching news articles
export function useNews() {
  const [news, setNews] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchNews() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('news')
          .select('*')
          .eq('published', true)
          .order('publish_date', { ascending: false })
          .limit(6)

        if (error) throw error
        setNews(data || [])
      } catch (err) {
        // Use mock data when Supabase is not connected
        console.warn('Supabase not connected, using mock data:', err)
        setNews(mockNews)
        setError(null)
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [])

  return { news, loading, error }
}

// Hook for fetching site settings
export function useSiteSettings() {
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchSettings() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('site_settings')
          .select('setting_key, setting_value')

        if (error) throw error
        
        const settingsMap = (data || []).reduce((acc, setting) => {
          acc[setting.setting_key] = setting.setting_value
          return acc
        }, {} as Record<string, string>)
        
        setSettings(settingsMap)
      } catch (err) {
        // Use mock data when Supabase is not connected
        console.warn('Supabase not connected, using mock data:', err)
        setSettings(mockSiteSettings)
        setError(null)
      } finally {
        setLoading(false)
      }
    }

    fetchSettings()
  }, [])

  return { settings, loading, error }
}

// Hook for fetching newsletters
export function useNewsletters() {
  const [newsletters, setNewsletters] = useState<Newsletter[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchNewsletters() {
      try {
        setLoading(true)
        const { data, error } = await supabase
          .from('newsletters')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false })

        if (error) throw error
        setNewsletters(data || [])
      } catch (err) {
        // Use mock data when Supabase is not connected
        console.warn('Supabase not connected, using mock data:', err)
        setNewsletters(mockNewsletters)
        setError(null)
      } finally {
        setLoading(false)
      }
    }

    fetchNewsletters()
  }, [])

  return { newsletters, loading, error }
}

// Hook for newsletter subscription
export function useNewsletterSubscription() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const subscribe = async (email: string, newsletterId?: string) => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(null)

      const { data, error } = await supabase.functions.invoke('newsletter-subscribe', {
        body: {
          email,
          newsletter_id: newsletterId
        }
      })

      if (error) throw error
      
      setSuccess(data?.data?.message || 'Successfully subscribed!')
      return data
    } catch (err) {
      // Handle Supabase not connected scenario gracefully
      if (err instanceof Error && (err.message.includes('Failed to fetch') || err.message.includes('NetworkError'))) {
        setSuccess('Thank you for subscribing! Your subscription will be processed once our backend is connected.')
      } else {
        const errorMessage = err instanceof Error ? err.message : 'Failed to subscribe'
        setError(errorMessage)
        throw err
      }
    } finally {
      setLoading(false)
    }
  }

  return { subscribe, loading, error, success }
}

// Hook for contact form submission
export function useContactForm() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const submitForm = async (formData: {
    name: string
    email: string
    company?: string
    subject?: string
    message: string
  }) => {
    try {
      setLoading(true)
      setError(null)
      setSuccess(null)

      const { data, error } = await supabase.functions.invoke('contact-form', {
        body: formData
      })

      if (error) throw error
      
      setSuccess(data?.data?.message || 'Message sent successfully!')
      return data
    } catch (err) {
      // Handle Supabase not connected scenario gracefully
      if (err instanceof Error && (err.message.includes('Failed to fetch') || err.message.includes('NetworkError'))) {
        setSuccess('Thank you for your message! We will get back to you once our backend is connected.')
      } else {
        const errorMessage = err instanceof Error ? err.message : 'Failed to send message'
        setError(errorMessage)
        throw err
      }
    } finally {
      setLoading(false)
    }
  }

  return { submitForm, loading, error, success }
}