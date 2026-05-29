'use client'

import { useState } from 'react'
import { Search, Check, Star, ShoppingCart, Info } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const singleTools = [
  {
    id: 1,
    name: 'Ahrefs',
    category: 'SEO & Backlink Analysis',
    plans: [
      {
        name: 'Basic',
        price: '৳499/month',
        features: ['5 Projects', '500 Keywords', '5,000 Crawled Pages'],
      },
      {
        name: 'Standard',
        price: '৳799/month',
        features: ['10 Projects', '1,000 Keywords', '10,000 Crawled Pages'],
      },
      {
        name: 'Advanced',
        price: '৳1,199/month',
        features: ['25 Projects', '2,500 Keywords', '25,000 Crawled Pages'],
      },
    ],
    description: 'Comprehensive SEO toolkit for backlink analysis, keyword research, and rank tracking.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Semrush',
    category: 'All-in-One Marketing',
    plans: [
      {
        name: 'Pro',
        price: '৳599/month',
        features: ['5 Projects', '500 Keywords', '10,000 Results per Report'],
      },
      {
        name: 'Guru',
        price: '৳999/month',
        features: ['15 Projects', '1,500 Keywords', '30,000 Results per Report'],
      },
      {
        name: 'Business',
        price: '৳1,499/month',
        features: ['40 Projects', '5,000 Keywords', '50,000 Results per Report'],
      },
    ],
    description: 'Complete marketing suite for SEO, PPC, content, social media, and competitive research.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Moz Pro',
    category: 'SEO Suite',
    plans: [
      {
        name: 'Standard',
        price: '৳399/month',
        features: ['5 Campaigns', '300 Keywords', '10,000 Page Crawls'],
      },
      {
        name: 'Medium',
        price: '৳599/month',
        features: ['10 Campaigns', '750 Keywords', '25,000 Page Crawls'],
      },
      {
        name: 'Large',
        price: '৳999/month',
        features: ['25 Campaigns', '2,500 Keywords', '100,000 Page Crawls'],
      },
    ],
    description: 'Powerful SEO tools for keyword research, link building, and site audits.',
    rating: 4.5,
  },
  {
    id: 4,
    name: 'Grammarly Premium',
    category: 'Writing Assistant',
    plans: [
      {
        name: 'Individual',
        price: '৳149/month',
        features: ['Advanced Grammar', 'Tone Detection', 'Plagiarism Checker'],
      },
    ],
    description: 'AI-powered writing assistant for grammar, spelling, and style improvements.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Canva Pro',
    category: 'Design Tool',
    plans: [
      {
        name: 'Pro',
        price: '৳199/month',
        features: ['Premium Templates', 'Brand Kit', '100GB Storage'],
      },
    ],
    description: 'Professional design tool for creating stunning graphics, presentations, and social media content.',
    rating: 5,
  },
  {
    id: 6,
    name: 'Jasper AI',
    category: 'AI Writing',
    plans: [
      {
        name: 'Creator',
        price: '৳499/month',
        features: ['50+ Templates', 'Unlimited Words', '5 Users'],
      },
      {
        name: 'Teams',
        price: '৳899/month',
        features: ['50+ Templates', 'Unlimited Words', '10 Users', 'Collaboration'],
      },
    ],
    description: 'AI content generator for blogs, marketing copy, and social media posts.',
    rating: 5,
  },
]

export default function SingleToolsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTool, setSelectedTool] = useState<number | null>(null)

  const filteredTools = singleTools.filter((tool) => {
    return tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           tool.category.toLowerCase().includes(searchTerm.toLowerCase())
  })

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Buy Single Tools
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Purchase individual SEO tools at affordable prices. Choose the plan that fits your needs.
          </p>
        </div>
      </section>

      {/* Search */}
      <Section>
        <div className="max-w-7xl mx-auto mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search tools..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Tools Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <Card key={tool.id} hover>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{tool.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{tool.category}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{tool.rating}</span>
                  </div>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm">{tool.description}</p>
                <div className="space-y-3">
                  {tool.plans.map((plan, index) => (
                    <div
                      key={index}
                      className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-primary-500 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white">{plan.name}</h4>
                        <span className="text-lg font-bold text-primary-600 dark:text-primary-400">{plan.price}</span>
                      </div>
                      <ul className="space-y-1 mb-3">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1">
                            <Check className="w-3 h-3 text-emerald-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button href="/group-buy/registration" size="sm" className="w-full">
                        Buy {plan.name}
                      </Button>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 dark:text-gray-400">No tools found matching your search.</p>
            </div>
          )}
        </div>
      </Section>

      {/* Info Section */}
      <Section dark>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-bold text-white mb-6 text-center">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Choose Your Tool</h3>
              <p className="text-gray-300">Select the SEO tool and plan that fits your needs.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Register & Pay</h3>
              <p className="text-gray-300">Create an account and complete your purchase securely.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Get Instant Access</h3>
              <p className="text-gray-300">Receive your login credentials and start using the tool immediately.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Need Help Choosing?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Not sure which tool is right for you? Contact us for personalized recommendations.
          </p>
          <Button href="/contact" size="lg">
            Contact Us
          </Button>
        </div>
      </Section>
    </>
  )
}
