import Link from 'next/link'
import { Search, Code, Globe, TrendingUp, Target, BarChart3, FileText, Settings, Layout, ShoppingCart, Database, MessageSquare, Calendar, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const services = [
  {
    id: 'audit',
    icon: Search,
    title: 'SEO Audit',
    description: 'Comprehensive website analysis identifying technical issues, on-page gaps, and growth opportunities.',
    price: 'Starting from $199',
    features: ['Technical Analysis', 'On-Page Review', 'Competitor Analysis', 'Actionable Roadmap'],
  },
  {
    id: 'on-page',
    icon: FileText,
    title: 'On-Page SEO',
    description: 'Optimize your website\'s content, meta tags, and structure for maximum search visibility.',
    price: 'Starting from $299/page',
    features: ['Content Optimization', 'Meta Tags', 'Internal Linking', 'Schema Markup'],
  },
  {
    id: 'technical',
    icon: Code,
    title: 'Technical SEO',
    description: 'Fix crawlability issues, improve site speed, and ensure search engine accessibility.',
    price: 'Starting from $399',
    features: ['Site Speed', 'Mobile Optimization', 'Schema Implementation', 'Core Web Vitals'],
  },
  {
    id: 'off-page',
    icon: BarChart3,
    title: 'Off-Page SEO',
    description: 'Build high-quality backlinks and establish your website\'s authority across the web.',
    price: 'Starting from $499/mo',
    features: ['Link Building', 'Brand Mentions', 'Social Signals', 'Authority Building'],
  },
  {
    id: 'local',
    icon: Globe,
    title: 'Local SEO',
    description: 'Dominate local search results and attract customers in your geographic area.',
    price: 'Starting from $349/mo',
    features: ['Google Business Profile', 'Local Citations', 'Review Management', 'Local Content'],
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-commerce SEO',
    description: 'Specialized optimization for online stores to increase product visibility and sales.',
    price: 'Starting from $599/mo',
    features: ['Product Optimization', 'Category Structure', 'Schema Markup', 'Conversion Focus'],
  },
  {
    id: 'shopify',
    icon: Layout,
    title: 'Shopify SEO',
    description: 'Expert optimization for Shopify stores to improve product rankings and conversions.',
    price: 'Starting from $499/mo',
    features: ['Theme Optimization', 'Product Pages', 'Collection Structure', 'Analytics Setup'],
  },
  {
    id: 'wordpress',
    icon: Settings,
    title: 'WordPress SEO',
    description: 'Tailored strategies for WordPress websites using best practices and plugins.',
    price: 'Starting from $349',
    features: ['Plugin Setup', 'Theme Optimization', 'Speed Optimization', 'Security'],
  },
  {
    id: 'keyword',
    icon: Target,
    title: 'Keyword Research',
    description: 'Identify high-value keywords that drive targeted traffic to your website.',
    price: 'Starting from $199',
    features: ['Keyword Discovery', 'Search Volume', 'Competition Analysis', 'Intent Classification'],
  },
  {
    id: 'content',
    icon: FileText,
    title: 'Content Strategy',
    description: 'Develop content plans that attract, engage, and convert your ideal customers.',
    price: 'Starting from $499/mo',
    features: ['Content Planning', 'Editorial Calendar', 'Content Creation', 'Performance Tracking'],
  },
  {
    id: 'link',
    icon: BarChart3,
    title: 'Link Building',
    description: 'Acquire authoritative backlinks that boost your website\'s domain authority.',
    price: 'Starting from $599/mo',
    features: ['Guest Posting', 'Broken Link Building', 'Digital PR', 'Quality Assurance'],
  },
  {
    id: 'gsc',
    icon: Database,
    title: 'Google Search Console',
    description: 'Proper configuration and monitoring of your website\'s search performance.',
    price: 'Starting from $149',
    features: ['Account Setup', 'Property Verification', 'Performance Monitoring', 'Issue Resolution'],
  },
  {
    id: 'analytics',
    icon: TrendingUp,
    title: 'Google Analytics',
    description: 'Track user behavior, conversions, and ROI with proper analytics implementation.',
    price: 'Starting from $199',
    features: ['Account Setup', 'Goal Configuration', 'E-commerce Tracking', 'Custom Reports'],
  },
  {
    id: 'consultation',
    icon: MessageSquare,
    title: 'SEO Consultation',
    description: 'Expert guidance and strategy development for your SEO initiatives.',
    price: 'Starting from $149/hour',
    features: ['Strategy Development', 'Problem Solving', 'Training', 'Ongoing Support'],
  },
  {
    id: 'monthly',
    icon: Calendar,
    title: 'Monthly SEO Service',
    description: 'Ongoing optimization, monitoring, and reporting for sustained growth.',
    price: 'Starting from $699/mo',
    features: ['Continuous Optimization', 'Link Building', 'Content Creation', 'Monthly Reports'],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            Our SEO Services
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Comprehensive Search Engine Optimization Solutions for Every Business Need
          </p>
        </div>
      </section>

      {/* Introduction */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            At RankFlow Digital, we offer a full suite of SEO services designed to improve your online visibility, drive qualified traffic, and increase conversions. Whether you need a complete SEO overhaul or specific optimization services, we have the expertise to deliver results.
          </p>
        </div>
      </Section>

      {/* Services Grid */}
      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.id} hover className="group">
              <service.icon className="w-12 h-12 text-primary-600 dark:text-primary-400 mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
              <div className="text-primary-600 dark:text-primary-400 font-semibold mb-4">{service.price}</div>
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Link 
                href="/contact" 
                className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:text-primary-700 dark:group-hover:text-primary-300"
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Every business is unique. Let's discuss your specific needs and create a customized SEO strategy for you.
          </p>
          <Button href="/contact" size="lg">
            Get a Custom Quote
          </Button>
        </div>
      </Section>
    </>
  )
}
