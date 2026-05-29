import { TrendingUp, Globe, ShoppingCart, BarChart3, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const caseStudies = [
  {
    id: 1,
    category: 'Local Business',
    icon: Globe,
    title: 'Restaurant Chain Local SEO',
    client: 'Dhaka Spice Restaurant Chain',
    challenge: 'Low visibility in local search results, inconsistent Google Business Profile listings, competing with established national chains',
    solution: 'Comprehensive local SEO audit, Google Business Profile optimization for all locations, local citation building, review generation strategy',
    results: ['400% increase in local search visibility', '250% increase in foot traffic', '35 Google reviews with 4.8 rating', 'Ranked #1 for "restaurant near me"'],
    timeline: '6 months',
    testimonial: 'Mahbub transformed our local presence. We went from invisible to dominating local search results.',
  },
  {
    id: 2,
    category: 'E-commerce',
    icon: ShoppingCart,
    title: 'Fashion Store E-commerce SEO',
    client: 'StyleHub Fashion (USA)',
    challenge: 'Low organic traffic (500 visitors/month), poor product page rankings, high bounce rate (75%), low conversion rate (0.8%)',
    solution: 'Technical SEO audit and fixes, product page optimization, category structure improvement, content strategy, link building',
    results: ['350% increase in organic traffic', '180% increase in online sales', 'Bounce rate reduced to 45%', '50+ products ranked on page 1'],
    timeline: '8 months',
    testimonial: 'The ROI has been incredible. Our organic sales now surpass our paid advertising revenue.',
  },
  {
    id: 3,
    category: 'B2B',
    icon: BarChart3,
    title: 'Software Company B2B SEO',
    client: 'TechFlow Solutions (Singapore)',
    challenge: 'Difficulty ranking for competitive keywords, low domain authority (DA 15), limited content presence',
    solution: 'Long-tail keyword strategy, comprehensive content strategy, thought leadership content, high-authority link building',
    results: ['200% improvement in keyword rankings', 'Domain authority increased to 35', '150% increase in lead generation', '30+ blog posts ranked on page 1'],
    timeline: '10 months',
    testimonial: 'Mahbub helped us compete with much larger companies. Our lead quality has improved dramatically.',
  },
  {
    id: 4,
    category: 'White-Label',
    icon: TrendingUp,
    title: 'Digital Agency White-Label SEO',
    client: 'Digital Pulse Agency (UK)',
    challenge: 'Needed reliable white-label SEO partner, consistent quality for diverse clients, scalable solution',
    solution: 'Comprehensive SEO audits, custom strategy development, implementation support, white-label reporting',
    results: ['Retained as ongoing SEO partner', '95% client satisfaction rate', 'Average 200% traffic increase', '15+ agency clients served'],
    timeline: 'Ongoing partnership (2+ years)',
    testimonial: 'Mahbub is our go-to SEO partner. His white-label services are top-notch.',
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            SEO Case Studies
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Real Results. Real Businesses. Measurable Success.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <Section>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            See how I've helped businesses across industries achieve their SEO goals. Each case study demonstrates my data-driven approach and the tangible results I deliver.
          </p>
        </div>
      </Section>

      {/* Case Studies */}
      <Section>
        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <div key={study.id} className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <study.icon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                  <span className="text-sm font-medium text-primary-600 dark:text-primary-400">{study.category}</span>
                </div>
                <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-4">
                  {study.title}
                </h2>
                <div className="text-gray-600 dark:text-gray-400 mb-6">
                  <span className="font-medium">Client:</span> {study.client}
                </div>
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Challenge</h4>
                    <p className="text-gray-600 dark:text-gray-400">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white mb-2">Solution</h4>
                    <p className="text-gray-600 dark:text-gray-400">{study.solution}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>Timeline: {study.timeline}</span>
                </div>
              </div>
              <Card>
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Results</h3>
                <ul className="space-y-3 mb-6">
                  {study.results.map((result, resultIndex) => (
                    <li key={resultIndex} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-gray-600 dark:text-gray-400">{result}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-gray-600 dark:text-gray-400 italic">"{study.testimonial}"</p>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Start Your Success Story
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Ready to achieve similar results for your business? Let's discuss your SEO goals.
          </p>
          <Button href="/contact" size="lg">
            Get Started Today
          </Button>
        </div>
      </Section>
    </>
  )
}
