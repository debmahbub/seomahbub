'use client'

import { useState } from 'react'
import { Search, Check, Star, TrendingUp, ExternalLink } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const tools = [
  {
    id: 1,
    name: 'Ahrefs',
    category: 'SEO & Backlink Analysis',
    price: '৳499/month',
    originalPrice: '৳2,999/month',
    rating: 5,
    features: [
      'Site Explorer & Backlink Analysis',
      'Keyword Research & Rank Tracking',
      'Content Explorer & Site Audit',
      'Competitor Analysis',
      'Rank Tracker',
    ],
    popular: true,
  },
  {
    id: 2,
    name: 'Semrush',
    category: 'All-in-One Marketing',
    price: '৳599/month',
    originalPrice: '৳3,499/month',
    rating: 5,
    features: [
      'Keyword Magic Tool',
      'Site Audit & On-Page SEO',
      'Backlink Analytics',
      'Position Tracking',
      'Social Media Tracker',
    ],
    popular: true,
  },
  {
    id: 3,
    name: 'Moz Pro',
    category: 'SEO Suite',
    price: '৳399/month',
    originalPrice: '৳2,499/month',
    rating: 4.5,
    features: [
      'Keyword Explorer',
      'Link Explorer',
      'Site Crawl',
      'Rank Tracking',
      'Page Optimization',
    ],
  },
  {
    id: 4,
    name: 'SE Ranking',
    category: 'SEO Platform',
    price: '৳349/month',
    originalPrice: '৳1,999/month',
    rating: 4.5,
    features: [
      'Keyword Research',
      'Website Audit',
      'Backlink Monitoring',
      'Rank Tracker',
      'Competitor Research',
    ],
  },
  {
    id: 5,
    name: 'Majestic SEO',
    category: 'Backlink Analysis',
    price: '৳299/month',
    originalPrice: '৳1,799/month',
    rating: 4,
    features: [
      'Backlink History',
      'Site Explorer',
      'Keyword Checker',
      'Clique Hunter',
      'Trust Flow & Citation Flow',
    ],
  },
  {
    id: 6,
    name: 'Screaming Frog',
    category: 'Technical SEO',
    price: '৳199/month',
    originalPrice: '৳999/month',
    rating: 4.5,
    features: [
      'Website Crawling',
      'SEO Audit',
      'Duplicate Content Detection',
      'Broken Link Analysis',
      'XML Sitemap Generation',
    ],
  },
  {
    id: 7,
    name: 'SpyFu',
    category: 'Competitor Intelligence',
    price: '৳249/month',
    originalPrice: '৳1,499/month',
    rating: 4,
    features: [
      'Competitor Keyword Research',
      'PPC Research',
      'Domain History',
      'SERP Analysis',
      'Ad History',
    ],
  },
  {
    id: 8,
    name: 'BuzzSumo',
    category: 'Content Marketing',
    price: '৳299/month',
    originalPrice: '৳1,799/month',
    rating: 4.5,
    features: [
      'Content Discovery',
      'Influencer Research',
      'Content Alerts',
      'Backlink Analysis',
      'Question Analyzer',
    ],
  },
  {
    id: 9,
    name: 'Grammarly Premium',
    category: 'Writing Assistant',
    price: '৳149/month',
    originalPrice: '৳899/month',
    rating: 5,
    features: [
      'Grammar & Spelling Check',
      'Tone Detection',
      'Plagiarism Checker',
      'Vocabulary Enhancement',
      'Style Suggestions',
    ],
  },
  {
    id: 10,
    name: 'Canva Pro',
    category: 'Design Tool',
    price: '৳199/month',
    originalPrice: '৳1,199/month',
    rating: 5,
    features: [
      'Premium Templates',
      'Brand Kit',
      'Background Remover',
      'Magic Resize',
      '100GB Cloud Storage',
    ],
  },
  {
    id: 11,
    name: 'Surfer SEO',
    category: 'Content Optimization',
    price: '৳399/month',
    originalPrice: '৳2,399/month',
    rating: 4.5,
    features: [
      'Content Editor',
      'SERP Analyzer',
      'Keyword Research',
      'Content Planner',
      'Audit Tool',
    ],
  },
  {
    id: 12,
    name: 'Jasper AI',
    category: 'AI Writing',
    price: '৳499/month',
    originalPrice: '৳2,999/month',
    rating: 5,
    features: [
      'AI Content Generation',
      '50+ Templates',
      'Plagiarism Checker',
      'SEO Mode',
      'Brand Voice',
    ],
  },
]

const categories = ['All', 'SEO & Backlink', 'Content Marketing', 'Technical SEO', 'Writing Assistant', 'Design Tool']

export default function ToolsListPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredTools = tools.filter((tool) => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.category.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'All' || tool.category.includes(selectedCategory)
    return matchesSearch && matchesCategory
  })

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Group Buy SEO Tools
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Access premium SEO tools at affordable prices. Save up to 85% on industry-leading tools.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <Section>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search tools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <Card key={tool.id} hover className="relative">
                {tool.popular && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-primary-600 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    POPULAR
                  </div>
                )}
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
                <div className="mb-4">
                  <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-1">{tool.price}</div>
                  <div className="text-sm text-gray-500 line-through">{tool.originalPrice}</div>
                </div>
                <ul className="space-y-2 mb-6">
                  {tool.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button href="/group-buy/single-tools" className="w-full">
                  Buy Now
                </Button>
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

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Need a Custom Package?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Can't find what you're looking for? Contact us for custom tool packages.
          </p>
          <Button href="/contact" size="lg">
            Contact Us
          </Button>
        </div>
      </Section>
    </>
  )
}
