'use client'

import { useState } from 'react'
import { Mail, Lock, Eye, EyeOff } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle login
    console.log('Login submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    })
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Login
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Access your account and manage your SEO tool subscriptions.
          </p>
        </div>
      </section>

      {/* Login Form */}
      <Section>
        <div className="max-w-md mx-auto">
          <Card>
            <h2 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Welcome Back
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Password *
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full pl-12 pr-12 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    id="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
                </label>
                <a href="#" className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all">
                Login
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <a href="/group-buy/registration" className="text-primary-600 dark:text-primary-400 hover:underline font-medium">
                  Register here
                </a>
              </p>
            </div>
          </Card>
        </div>
      </Section>

      {/* Info */}
      <Section dark>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white mb-6 text-center">
            Account Benefits
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gray-800 dark:bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-2">Dashboard Access</h3>
              <p className="text-gray-400">Manage all your tool subscriptions from one convenient dashboard.</p>
            </div>
            <div className="bg-gray-800 dark:bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-2">Instant Support</h3>
              <p className="text-gray-400">Get help with any issues through our dedicated support system.</p>
            </div>
            <div className="bg-gray-800 dark:bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-2">Order History</h3>
              <p className="text-gray-400">Track all your purchases and view your order history anytime.</p>
            </div>
            <div className="bg-gray-800 dark:bg-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-2">Exclusive Offers</h3>
              <p className="text-gray-400">Get access to special discounts and promotions for members only.</p>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
