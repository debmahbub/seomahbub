import { Award, TrendingUp, BarChart3, Globe, ShoppingCart, Code } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const portfolioItems = [
  {
    category: 'SEOClerks',
    icon: Award,
    title: 'SEOClerks Level 2 Seller',
    description: 'Consistently delivering quality SEO services with 150+ orders completed and 100% positive feedback.',
    stats: ['150+ Orders', '100% Feedback', 'Level 2 Status'],
  },
  {
    category: 'Fiverr',
    icon: TrendingUp,
    title: 'Fiverr Top Rated Seller',
    description: 'Top rated seller with 100+ projects delivered across various SEO services.',
    stats: ['100+ Projects', '5-Star Rating', '75% Repeat Clients'],
  },
  {
    category: 'Local Business',
    icon: Globe,
    title: 'Restaurant Chain SEO',
    description: 'Local SEO for 5-location restaurant chain resulting in 400% increase in local visibility.',
    stats: ['400% Visibility', '250% Foot Traffic', '35 Reviews'],
  },
  {
    category: 'E-commerce',
    icon: ShoppingCart,
    title: 'Fashion Store Optimization',
    description: 'E-commerce SEO for US-based fashion store with 350% traffic increase.',
    stats: ['350% Traffic', '180% Sales', '50+ Products Ranked'],
  },
  {
    category: 'B2B',
    icon: BarChart3,
    title: 'Software Company SEO',
    description: 'B2B SEO for Singapore software company with 200% ranking improvement.',
    stats: ['200% Rankings', '150% Leads', 'DA 15 → 35'],
  },
  {
    category: 'White-Label',
    icon: Code,
    title: 'Digital Agency Partner',
    description: 'White-label SEO services for UK digital agency with 95% client satisfaction.',
    stats: ['95% Satisfaction', '15+ Agency Clients', '2+ Years Partnership'],
  },
]

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            My SEO Portfolio
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            A Track Record of Success Across Industries and Platforms
          </p>
        </div>
      </section>

      {/* Introduction */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            My portfolio showcases the diverse range of SEO projects I've completed for clients across different industries, platforms, and geographic locations. From local businesses in Bangladesh to international e-commerce stores and digital agencies.
          </p>
        </div>
      </Section>

      {/* Marketplace Experience */}
      <Section dark>
        <h2 className="text-3xl font-display font-bold text-white mb-8 text-center">
          Marketplace Experience
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {portfolioItems.slice(0, 2).map((item, index) => (
            <Card key={index} className="bg-gray-800 dark:bg-gray-700 border-gray-700 dark:border-gray-600">
              <item.icon className="w-12 h-12 text-primary-500 mb-4" />
              <div className="text-sm text-primary-400 mb-2">{item.category}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 mb-6">{item.description}</p>
              <div className="flex flex-wrap gap-3">
                {item.stats.map((stat, statIndex) => (
                  <span key={statIndex} className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm">
                    {stat}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Client Results */}
      <Section>
        <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
          Client Results Showcase
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Local Business', before: '200/mo', after: '800/mo', growth: '300%' },
            { label: 'E-commerce', before: '1,500/mo', after: '5,200/mo', growth: '247%' },
            { label: 'B2B Company', before: '500/mo', after: '1,800/mo', growth: '260%' },
            { label: 'Blog', before: '300/mo', after: '2,100/mo', growth: '600%' },
          ].map((result, index) => (
            <Card key={index} hover>
              <div className="text-center">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">{result.label}</div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{result.growth}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">Traffic Increase</div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="text-xs text-gray-500">Before: {result.before}</div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400">After: {result.after}</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Industry Experience */}
      <Section>
        <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-8 text-center">
          Industry Experience
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            'Restaurants', 'E-commerce', 'Technology', 'Healthcare', 'Education',
            'Real Estate', 'Professional Services', 'Manufacturing', 'Travel', 'Fashion',
          ].map((industry, index) => (
            <Card key={index} className="text-center py-6">
              <div className="text-gray-900 dark:text-white font-medium">{industry}</div>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Discuss Your Project
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to achieve similar results for your business? Let's discuss your SEO needs.
          </p>
          <Button href="/contact" size="lg">
            Get In Touch
          </Button>
        </div>
      </Section>
    </>
  )
}
