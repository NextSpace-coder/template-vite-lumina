'use client'

import { useState } from 'react'
import { getSupabaseClient, getTableName } from '@/lib/supabase'

interface NewsletterSignupProps {
  className?: string
  title?: string
  description?: string
  placeholder?: string
  buttonText?: string
}

export default function NewsletterSignup({ 
  className = '',
  title = 'Stay Updated',
  description = 'Get the latest updates and insights delivered to your inbox.',
  placeholder = 'Enter your email address',
  buttonText = 'Subscribe'
}: NewsletterSignupProps) {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState<'success' | 'error'>('success')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase
        .from(getTableName('newsletter_subscriptions'))
        .insert({ email })

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          setMessageType('error')
          setMessage('This email is already subscribed to our newsletter.')
        } else {
          throw error
        }
      } else {
        setMessageType('success')
        setMessage('Successfully subscribed! Thank you for joining our newsletter.')
        setEmail('')
      }
    } catch (error: any) {
      setMessageType('error')
      setMessage(error.message || 'An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={className}>
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold font-uncut-sans mb-2">{title}</h3>
        <p className="text-gray-400">{description}</p>
      </div>
      
      {message && (
        <div className={`mb-4 p-3 rounded-lg text-sm ${
          messageType === 'success' 
            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
            : 'bg-red-500/10 border border-red-500/20 text-red-400'
        }`}>
          {message}
        </div>
      )}
      
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={placeholder}
            className="form-input py-2 w-full"
            required
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          className="btn-sm text-white bg-linear-to-t from-blue-600 to-blue-400 hover:to-blue-500 shadow-lg group disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
          disabled={isLoading}
        >
          {isLoading ? 'Subscribing...' : buttonText}
          {!isLoading && (
            <span className="tracking-normal text-blue-200 group-hover:translate-x-0.5 transition-transform duration-150 ease-in-out ml-1">
              -&gt;
            </span>
          )}
        </button>
      </form>
    </div>
  )
}