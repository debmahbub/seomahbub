'use client'

import { Check, Star, TrendingUp, Zap, Crown } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const packages = [
  {
    id: 1,
    name: 'Starter Combo',
    price: '৳999/month',
    originalPrice: '৳5,999/month',
    savings: '83%',
    popular: false,
    tools: [
      'Ahrefs Basic',
      'SE Ranking',
      'Grammarly Premium',
      'Canva Pro',
    ],
    features: [
      '4 Premium Tools',
      '24/7 Access',
      'Email Support',
      'Basic Tutorials',
    ],
  },
  {
    id: 2,
    name: 'Pro Combo',
    price: '৳1,999/month',
    originalPrice: '৳11,999/month',
    savings: '83%',
    popular: true,
    tools: [
      'Ahrefs Standard',
      'Semrush Pro',
      'Moz Pro',
      'SE Ranking',
      'Grammarly Premium',
      'Canva Pro',
    ],
    features: [
      '6 Premium Tools',
      '24/7 Access',
      'Priority Support',
      'Advanced Tutorials',
      'Monthly Reports',
    ],
  },
  {
    id: 3,
    name: 'Business Combo',
    price: '৳3,499/month',
    originalPrice: '৳19,999/month',
    savings: '82%',
    popular: false,
    tools: [
      'Ahrefs Advanced',
      'Semrush Guru',
      'Moz Pro',
      'SE Ranking',
      'Majestic SEO',
      'Screaming Frog',
      'SpyFu',
      'BuzzSumo',
      'Grammarly Premium',
      'Canva Pro',
    ],
    features: [
      '10 Premium Tools',
      '24/7 Access',
      'Dedicated Support',
      'Expert Consultation',
      'Custom Reports',
      'Team Access (up to 5 users)',
    ],
  },
  {
    id: 4,
    name: 'Agency Combo',
    price: '৳5,999/month',
    originalPrice: '৳34,999/month',
    savings: '83%',
    popular: false,
    tools: [
      'Ahrefs Agency',
      'Semrush Business',
      'Moz Pro',
      'SE Ranking',
      'Majestic SEO',
      'Screaming Frog',
      'SpyFu',
      'BuzzSumo',
      'Surfer SEO',
      'Jasper AI',
      'Grammarly Premium',
      'Canva Pro',
    ],
    features: [
      '12 Premium Tools',
      '24/7 Access',
      'VIP Support',
      'Account Manager',
      'Custom Integrations',
      'Team Access (up to 20 users)',
      'API Access',
    ],
  },
]

const additionalBenefits = [
  'Instant Access After Purchase',
  'Secure & Private Accounts',
  'Regular Tool Updates',
  'Money-Back Guarantee (7 days)',
  'No Hidden Fees',
  'Flexible Subscription',
]

export default function ComboPackagesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Combo Packages
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Get maximum value with our combo packages. Access multiple premium SEO tools at unbeatable prices.
          </p>
        </div>
      </section>

      {/* Packages */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg) => (
              <Card key={pkg.id} hover className={`relative ${pkg.popular ? 'border-2 border-primary-500' : ''}`}>
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary-600 to-emerald-500 text-white text-center py-2 text-sm font-bold">
                    MOST POPULAR
                  </div>
                )}
                <div className={`${pkg.popular ? 'pt-10' : 'pt-6'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{pkg.name}</h3>
                    {pkg.id === 4 && <Crown className="w-6 h-6 text-yellow-500" />}
                  </div>
                  <div className="mb-4">
                    <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">{pkg.price}</div>
                    <div className="text-sm text-gray-500 line-through">{pkg.originalPrice}</div>
                    <div className="text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                      Save {pkg.savings}
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Included Tools:</div>
                    <ul className="space-y-1">
                      {pkg.tools.map((tool, index) => (
                        <li key={index} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          <Check className="w-3 h-3 text-emerald-500" />
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button href="/group-buy/registration" className="w-full" variant={pkg.popular ? 'primary' : 'outline'}>
                    Get Started
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Benefits */}
      <Section dark>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
            Why Choose Our Combo Packages?
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {additionalBenefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <span className="text-gray-300">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Comparison */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
            Package Comparison
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-4 px-4 text-gray-900 dark:text-white font-medium">Features</th>
                  <th className="text-center py-4 px-4 text-gray-900 dark:text-white font-medium">Starter</th>
                  <th className="text-center py-4 px-4 text-gray-900 dark:text-white font-medium bg-primary-50 dark:bg-primary-900/20">Pro</th>
                  <th className="text-center py-4 px-4 text-gray-900 dark:text-white font-medium">Business</th>
                  <th className="text-center py-4 px-4 text-gray-900 dark:text-white font-medium">Agency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">Number of Tools</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">4</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400 bg-primary-50 dark:bg-primary-900/20">6</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">10</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">12</td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">Team Users</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">1</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400 bg-primary-50 dark:bg-primary-900/20">1</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">5</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">20</td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">Support Level</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">Email</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400 bg-primary-50 dark:bg-primary-900/20">Priority</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">Dedicated</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">VIP</td>
                </tr>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">API Access</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">❌</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400 bg-primary-50 dark:bg-primary-900/20">❌</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">❌</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">✅</td>
                </tr>
                <tr>
                  <td className="py-4 px-4 text-gray-700 dark:text-gray-300">Custom Reports</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">❌</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400 bg-primary-50 dark:bg-primary-900/20">✅</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">✅</td>
                  <td className="text-center py-4 px-4 text-gray-600 dark:text-gray-400">✅</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Choose the package that fits your needs and start using premium SEO tools today.
          </p>
          <Button href="/group-buy/registration" size="lg">
            Register Now
          </Button>
        </div>
      </Section>
    </>
  )
}
