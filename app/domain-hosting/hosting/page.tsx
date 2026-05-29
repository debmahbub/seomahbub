'use client'

import { Server, Check, Star, ExternalLink, Shield, Zap, Clock, HeadphonesIcon } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const hostingProviders = [
  {
    id: 1,
    name: 'Hostinger',
    logo: 'H',
    rating: 4.8,
    startingPrice: '$2.99/month',
    features: [
      'Free Domain (1 Year)',
      '100GB NVMe SSD',
      'Unlimited Bandwidth',
      'Free SSL Certificate',
      '24/7 Support',
      '30-Day Money-Back Guarantee',
    ],
    popular: true,
    affiliateLink: 'https://www.hostinger.com/?aff=12345',
    description: 'Affordable hosting with excellent performance and customer support.',
    type: 'Shared Hosting',
  },
  {
    id: 2,
    name: 'Bluehost',
    logo: 'B',
    rating: 4.6,
    startingPrice: '$2.95/month',
    features: [
      'Free Domain (1 Year)',
      '50GB SSD Storage',
      'Unlimited Bandwidth',
      'Free SSL Certificate',
      '1-Click WordPress Install',
      '24/7 Support',
    ],
    popular: true,
    affiliateLink: 'https://www.bluehost.com/?aff=12345',
    description: 'Official WordPress recommended hosting provider.',
    type: 'Shared Hosting',
  },
  {
    id: 3,
    name: 'SiteGround',
    logo: 'SG',
    rating: 4.9,
    startingPrice: '$3.99/month',
    features: [
      'Free Website Migration',
      '10GB Web Space',
      'Unlimited Websites',
      'Free SSL & CDN',
      'Daily Backups',
      '24/7 Expert Support',
    ],
    popular: true,
    affiliateLink: 'https://www.siteground.com/?aff=12345',
    description: 'Top-rated hosting with exceptional customer service and performance.',
    type: 'Shared Hosting',
  },
  {
    id: 4,
    name: 'Cloudways',
    logo: 'CW',
    rating: 4.7,
    startingPrice: '$10/month',
    features: [
      'Cloud Infrastructure',
      'Free SSL',
      '24/7 Support',
      'Auto-Scaling',
      'Free CDN',
      'Staging Environment',
    ],
    popular: false,
    affiliateLink: 'https://www.cloudways.com/?aff=12345',
    description: 'Managed cloud hosting for high-performance websites.',
    type: 'Cloud Hosting',
  },
  {
    id: 5,
    name: 'A2 Hosting',
    logo: 'A2',
    rating: 4.6,
    startingPrice: '$2.99/month',
    features: [
      'Turbo Servers (20x Faster)',
      'Free SSD',
      'Unlimited Bandwidth',
      'Free SSL',
      'Anytime Money-Back Guarantee',
      '24/7 Support',
    ],
    popular: false,
    affiliateLink: 'https://www.a2hosting.com/?aff=12345',
    description: 'High-speed hosting with turbo servers for maximum performance.',
    type: 'Shared Hosting',
  },
  {
    id: 6,
    name: 'WP Engine',
    logo: 'WPE',
    rating: 4.8,
    startingPrice: '$23/month',
    features: [
      'Managed WordPress',
      'Free SSL',
      'Daily Backups',
      'Staging Environment',
      '24/7 Support',
      'One-Click Restore',
    ],
    popular: false,
    affiliateLink: 'https://wpengine.com/?aff=12345',
    description: 'Premium managed WordPress hosting for serious businesses.',
    type: 'Managed WordPress',
  },
]

const hostingTypes = [
  {
    icon: Server,
    title: 'Shared Hosting',
    description: 'Cost-effective option for small websites and beginners.',
    priceRange: '$2 - $10/month',
  },
  {
    icon: Zap,
    title: 'VPS Hosting',
    description: 'More resources and control for growing websites.',
    priceRange: '$20 - $100/month',
  },
  {
    icon: Shield,
    title: 'Dedicated Server',
    description: 'Maximum performance and security for large sites.',
    priceRange: '$100 - $500+/month',
  },
  {
    icon: Server,
    title: 'Cloud Hosting',
    description: 'Scalable and reliable hosting with pay-as-you-go pricing.',
    priceRange: '$10 - $200+/month',
  },
]

export default function HostingServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-6">
            <Server className="w-12 h-12 text-primary-600 dark:text-primary-400" />
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white">
              Hosting Services
            </h1>
          </div>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Find the perfect hosting solution for your website. Compare top providers and choose the best fit for your needs.
          </p>
        </div>
      </section>

      {/* Hosting Types */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
            Hosting Types
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hostingTypes.map((type, index) => (
              <Card key={index} hover>
                <type.icon className="w-12 h-12 text-primary-600 dark:text-primary-400 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{type.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{type.description}</p>
                <div className="text-sm font-semibold text-primary-600 dark:text-primary-400">
                  {type.priceRange}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* Hosting Providers */}
      <Section dark>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
            Top Hosting Providers
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hostingProviders.map((provider) => (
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
                  <div className="text-xs text-primary-600 dark:text-primary-400 font-medium mb-2">
                    {provider.type}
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

      {/* Features to Look For */}
      <Section>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
            What to Look For
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Speed & Performance</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Look for SSD storage, CDN integration, and fast servers.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Security Features</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Free SSL, daily backups, and malware protection are essential.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <HeadphonesIcon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">24/7 Support</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Round-the-clock support via chat, phone, or ticket system.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">Uptime Guarantee</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">Look for 99.9% uptime or higher for reliable service.</p>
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
            Not sure which hosting provider is right for you? Contact us for personalized recommendations.
          </p>
          <Button href="/contact" size="lg">
            Get Expert Advice
          </Button>
        </div>
      </Section>
    </>
  )
}
