'use client'

import { Globe, Check, Star, ExternalLink, Shield, Zap } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const domainProviders = [
  {
    id: 1,
    name: 'Namecheap',
    logo: 'NC',
    rating: 4.8,
    startingPrice: '$8.88/year',
    features: [
      'Free WHOIS Privacy Protection',
      'Free Email Forwarding',
      'URL Forwarding',
      'DNS Management',
      '24/7 Customer Support',
    ],
    popular: true,
    affiliateLink: 'https://www.namecheap.com/?aff=12345',
    description: 'Leading domain registrar with affordable pricing and excellent customer service.',
  },
  {
    id: 2,
    name: 'GoDaddy',
    logo: 'GD',
    rating: 4.5,
    startingPrice: '$11.99/year',
    features: [
      'Free Domain Privacy',
      'Free Business Email',
      'Website Builder',
      'SSL Certificate',
      '24/7 Support',
    ],
    popular: false,
    affiliateLink: 'https://www.godaddy.com/?aff=12345',
    description: 'World\'s largest domain registrar with comprehensive services.',
  },
  {
    id: 3,
    name: 'Cloudflare',
    logo: 'CF',
    rating: 4.9,
    startingPrice: '$9.93/year',
    features: [
      'Built-in Security',
      'DDoS Protection',
      'Fast DNS',
      'SSL/TLS Encryption',
      'No Markup Pricing',
    ],
    popular: true,
    affiliateLink: 'https://www.cloudflare.com/products/registrar/?aff=12345',
    description: 'Modern domain registrar with security-first approach and at-cost pricing.',
  },
  {
    id: 4,
    name: 'Google Domains',
    logo: 'G',
    rating: 4.7,
    startingPrice: '$12.00/year',
    features: [
      'Free Privacy Protection',
      'Google Workspace Integration',
      'Simple Management',
      'Auto-renewal',
      'Transfer Lock',
    ],
    popular: false,
    affiliateLink: 'https://domains.google/?aff=12345',
    description: 'Google\'s domain registration service with seamless Google integration.',
  },
  {
    id: 5,
    name: 'Hover',
    logo: 'H',
    rating: 4.6,
    startingPrice: '$12.99/year',
    features: [
      'Free WHOIS Privacy',
      'Email Forwarding',
      'Two-Factor Authentication',
      'Clean Interface',
      'No Upsells',
    ],
    popular: false,
    affiliateLink: 'https://www.hover.com/?aff=12345',
    description: 'Simple, transparent domain registration without aggressive upselling.',
  },
  {
    id: 6,
    name: 'Porkbun',
    logo: 'PB',
    rating: 4.8,
    startingPrice: '$8.03/year',
    features: [
      'Free WHOIS Privacy',
      'Free SSL Certificate',
      'Email Forwarding',
      'Low Prices',
      'No Hidden Fees',
    ],
    popular: false,
    affiliateLink: 'https://porkbun.com/?aff=12345',
    description: 'Affordable domain registrar with excellent privacy features.',
  },
]

const extensions = [
  '.com - Most popular and recognized',
  '.net - Great for tech and network sites',
  '.org - Ideal for non-profits and organizations',
  '.io - Popular for startups and tech',
  '.co - Short and memorable alternative to .com',
  '.info - Good for informational sites',
  '.biz - Perfect for business websites',
  '.me - Great for personal brands',
]

export default function DomainServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-12 h-12 text-primary-600 dark:text-primary-400" />
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white">
              Domain Services
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Register your perfect domain name with trusted providers. Compare prices and features to find the best option for your needs.
          </p>
        </div>
      </section>

      {/* Popular Extensions */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
            Popular Domain Extensions
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {extensions.map((ext, index) => (
              <Card key={index} className="text-center py-6">
                <div className="text-2xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                  {ext.split(' - ')[0]}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  {ext.split(' - ')[1]}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Domain Providers */}
      <Section dark>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
            Trusted Domain Providers
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domainProviders.map((provider) => (
              <Card key={provider.id} hover className={`relative ${provider.popular ? 'border-2 border-primary-500' : ''}`}>
                {provider.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-primary-600 to-emerald-500 text-white text-center py-2 text-sm font-bold">
                    RECOMMENDED
                  </div>
                )}
                <div className={`${provider.popular ? 'pt-10' : 'pt-6'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-emerald-500 rounded-xl flex items-center justify-center">
                      <span className="text-white font-bold text-2xl">{provider.logo}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{provider.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{provider.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{provider.description}</p>
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-4">
                    {provider.startingPrice}
                  </div>
                  <ul className="space-y-2 mb-6">
                    {provider.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={provider.affiliateLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-primary-600 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg hover:scale-105 transition-all"
                  >
                    Get Started <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Tips */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
            Domain Registration Tips
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Choose a Memorable Name</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Keep it short, easy to spell, and easy to remember.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Avoid Hyphens and Numbers</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">They can make your domain harder to remember and type.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Check className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Check Trademark Issues</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Ensure your domain doesn't infringe on existing trademarks.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Globe className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Consider Multiple Extensions</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Protect your brand by registering multiple TLDs.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Need Help Choosing?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Not sure which domain provider is right for you? Contact us for personalized recommendations.
          </p>
          <Button href="/contact" size="lg">
            Get Expert Advice
          </Button>
        </div>
      </Section>
    </>
  )
}
