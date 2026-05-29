import { Calendar, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const blogPosts = [
  {
    id: 1,
    title: 'Complete Guide to Local SEO in Bangladesh 2024',
    excerpt: 'Learn how to dominate local search results in Bangladesh with proven strategies for Google Business Profile optimization, local citations, and review management.',
    category: 'Local SEO',
    date: 'May 15, 2024',
    readTime: '12 min read',
    image: '/blog/local-seo.jpg',
  },
  {
    id: 2,
    title: '10 Technical SEO Issues Killing Your Rankings',
    excerpt: 'Discover the most common technical SEO problems that prevent your website from ranking well and learn practical solutions to resolve them.',
    category: 'Technical SEO',
    date: 'May 10, 2024',
    readTime: '15 min read',
    image: '/blog/technical-seo.jpg',
  },
  {
    id: 3,
    title: 'E-commerce SEO: The Ultimate Guide for Shopify Stores',
    excerpt: 'A comprehensive guide to optimizing your Shopify store for search engines, from product pages to collections and everything in between.',
    category: 'E-commerce SEO',
    date: 'May 5, 2024',
    readTime: '18 min read',
    image: '/blog/shopify-seo.jpg',
  },
  {
    id: 4,
    title: 'Google Algorithm Update May 2024: What You Need to Know',
    excerpt: 'The latest Google algorithm update focuses on content quality and user experience. Here\'s what changed and how to adapt your SEO strategy.',
    category: 'Industry News',
    date: 'April 28, 2024',
    readTime: '8 min read',
    image: '/blog/algorithm-update.jpg',
  },
  {
    id: 5,
    title: 'How to Build High-Quality Backlinks in 2024',
    excerpt: 'Link building has evolved. Learn modern, white-hat strategies to acquire authoritative backlinks that actually improve your rankings.',
    category: 'Link Building',
    date: 'April 20, 2024',
    readTime: '14 min read',
    image: '/blog/link-building.jpg',
  },
  {
    id: 6,
    title: 'SEO for Small Businesses: A Complete Beginner\'s Guide',
    excerpt: 'Everything small business owners need to know about SEO to get started, from basic concepts to actionable strategies you can implement today.',
    category: 'SEO Basics',
    date: 'April 15, 2024',
    readTime: '20 min read',
    image: '/blog/small-business-seo.jpg',
  },
]

const categories = [
  'Technical SEO',
  'On-Page SEO',
  'Off-Page SEO',
  'Local SEO',
  'E-commerce SEO',
  'Content Marketing',
  'Link Building',
  'WordPress SEO',
  'Keyword Research',
  'SEO Tools',
  'Industry News',
  'Case Studies',
  'Generative AI',
  'Enterprise SEO',
  'PPC & Paid Media',
  'Analytics & Data',
  'Web Hosting Affiliate',
  'AI Search Optimization',
  'Core Web Vitals',
  'SEO Audits',
]

export default function BlogPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
            SEO Blog & Resources
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
            Expert Insights, Tips, and Strategies to Grow Your Online Presence
          </p>
        </div>
      </section>

      {/* Newsletter Signup */}
      <Section>
        <Card className="bg-gradient-to-r from-primary-600 to-emerald-500 text-white border-none">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-display font-bold mb-4">
                Get Weekly SEO Tips
              </h2>
              <p className="text-lg opacity-90">
                Join 5,000+ business owners and marketers receiving actionable SEO insights every week.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button className="bg-white text-primary-600 hover:bg-gray-100">
                Subscribe
              </Button>
            </div>
          </div>
        </Card>
      </Section>

      {/* Categories */}
      <Section>
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            >
              {category}
            </button>
          ))}
        </div>
      </Section>

      {/* Blog Posts */}
      <Section>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.id} hover>
              <div className="aspect-video bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 rounded-lg mb-4 flex items-center justify-center">
                <span className="text-gray-400 dark:text-gray-600">Blog Image</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full">
                  {post.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                {post.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                {post.excerpt}
              </p>
              <Link
                href={`/blog/${post.id}`}
                className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300"
              >
                Read More <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Card>
          ))}
        </div>
      </Section>

      {/* Load More */}
      <Section>
        <div className="text-center">
          <Button variant="outline" size="lg">
            Load More Posts
          </Button>
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Need Help Implementing These Strategies?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Get expert help to implement these SEO strategies for your business.
          </p>
          <Button href="/contact" size="lg">
            Get Free Consultation
          </Button>
        </div>
      </Section>
    </>
  )
}
