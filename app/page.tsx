'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Search, TrendingUp, Target, Award, Clock, Users, CheckCircle2, ArrowRight, Star, Zap, BarChart3, Globe, Shield, Code } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

const services = [
  {
    icon: Search,
    title: 'SEO Audit',
    description: 'Comprehensive website analysis identifying technical issues and growth opportunities.',
    href: '/services#audit',
  },
  {
    icon: Code,
    title: 'Technical SEO',
    description: 'Fix crawlability issues, improve site speed, and ensure search engine accessibility.',
    href: '/services#technical',
  },
  {
    icon: Globe,
    title: 'Local SEO',
    description: 'Dominate local search results and attract customers in your geographic area.',
    href: '/services#local',
  },
  {
    icon: TrendingUp,
    title: 'E-commerce SEO',
    description: 'Specialized optimization for online stores to increase product visibility and sales.',
    href: '/services#ecommerce',
  },
  {
    icon: Target,
    title: 'Keyword Research',
    description: 'Identify high-value keywords that drive targeted traffic to your website.',
    href: '/services#keyword',
  },
  {
    icon: BarChart3,
    title: 'Link Building',
    description: 'Build high-quality backlinks and establish your website\'s authority.',
    href: '/services#link',
  },
]

const stats = [
  { value: '4+', label: 'Years Experience' },
  { value: '100+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '300%', label: 'Avg Traffic Increase' },
]

const testimonials = [
  {
    name: 'Rahim Ahmed',
    company: 'TechStart Bangladesh',
    text: 'Mahbub\'s SEO expertise transformed our online presence. Our website went from page 5 to page 1 for our main keywords within 6 months.',
    rating: 5,
  },
  {
    name: 'Sarah Johnson',
    company: 'StyleHub Fashion',
    text: 'Professional, responsive, and results-driven. Our organic traffic has tripled since working with him.',
    rating: 5,
  },
  {
    name: 'David Kim',
    company: 'Digital Pulse Agency',
    text: 'As a fellow agency owner, I trust Mahbub completely with our clients\' SEO needs. His white-label services are top-notch.',
    rating: 5,
  },
]

const faqs = [
  {
    question: 'How long does it take to see SEO results?',
    answer: 'SEO is a long-term strategy. Typically, you\'ll start seeing initial improvements within 3-4 months, with significant results appearing within 6-12 months.',
  },
  {
    question: 'Do you guarantee first-page rankings?',
    answer: 'I don\'t make unrealistic guarantees. However, I guarantee that I\'ll use proven, white-hat SEO strategies to improve your rankings significantly.',
  },
  {
    question: 'What makes your SEO services different?',
    answer: 'My combination of data-driven approach, transparent reporting, customized strategies, and marketplace-verified expertise sets me apart.',
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Absolutely! I work with clients from Bangladesh, USA, UK, Canada, Australia, and many other countries.',
  },
]

function AnimatedSection({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 dark:opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-6">
              <Award className="w-4 h-4 mr-2" />
              SEOClerks Level 2 Seller • Fiverr SEO Consultant
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-gray-900 dark:text-white mb-6">
              Dominate Search Results.
              <span className="block gradient-text">Grow Your Business.</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
              Data-driven SEO strategies that deliver measurable results. Trusted by 100+ businesses across Bangladesh and internationally since 2021.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                Get Your Free SEO Audit
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Book a 30-Minute Consultation
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-gray-600 dark:text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Introduction Section */}
      <Section>
        <AnimatedSection>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
                Meet Md. Mahbubur Rahman
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                I'm a passionate SEO consultant dedicated to helping businesses achieve online visibility and sustainable growth. Since 2021, I've been mastering the art and science of SEO, working with local businesses in Bangladesh, e-commerce stores, startups, and international clients.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                My approach is simple: combine technical expertise with creative strategy to deliver results that matter. I don't just chase rankings – I focus on driving qualified traffic that converts into customers.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-gray-700 dark:text-gray-300">SEOClerks Level 2 Seller</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-gray-700 dark:text-gray-300">Fiverr Top Rated Seller</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  <span className="text-gray-700 dark:text-gray-300">4+ Years Experience</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary-600 to-emerald-500 rounded-2xl p-8 text-white">
                <div className="text-6xl font-bold mb-4">4+</div>
                <div className="text-xl mb-6">Years of Excellence</div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5" />
                    <span>Quick Response Time</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5" />
                    <span>100+ Happy Clients</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5" />
                    <span>5-Star Ratings</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Section>

      {/* Services Section */}
      <Section dark>
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              Comprehensive SEO Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              From technical audits to ongoing optimization, I provide end-to-end SEO solutions for every business need.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} hover className="group">
                <service.icon className="w-12 h-12 text-primary-600 dark:text-primary-400 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{service.description}</p>
                <Link href={service.href} className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:text-primary-700 dark:group-hover:text-primary-300">
                  Learn More <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/services" size="lg">
              Explore All Services
            </Button>
          </div>
        </AnimatedSection>
      </Section>

      {/* Why Choose Me Section */}
      <Section>
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
              Why Businesses Trust Me
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              What sets me apart from other SEO agencies and consultants.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: BarChart3, title: 'Data-Driven Approach', desc: 'Every decision is backed by data and analytics.' },
              { icon: Shield, title: 'Transparent Reporting', desc: 'Receive detailed monthly reports showing exactly what\'s working.' },
              { icon: Target, title: 'Customized Strategies', desc: 'No one-size-fits-all solutions. Each strategy is tailored to you.' },
              { icon: CheckCircle2, title: 'White-Hat Techniques', desc: 'Only ethical, sustainable SEO practices.' },
              { icon: TrendingUp, title: 'Proven Results', desc: 'Track record of delivering 200-500% traffic increases.' },
              { icon: Zap, title: 'Continuous Communication', desc: 'Regular updates and always available to answer questions.' },
            ].map((item, index) => (
              <Card key={index} hover>
                <item.icon className="w-10 h-10 text-primary-600 dark:text-primary-400 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
              </Card>
            ))}
          </div>
        </AnimatedSection>
      </Section>

      {/* Testimonials Section */}
      <Section dark>
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-display font-bold text-white mb-4">
              What My Clients Say
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Don't just take my word for it – hear from businesses I've helped succeed.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gray-800 dark:bg-gray-700 border-gray-700 dark:border-gray-600">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-white">{testimonial.name}</div>
                  <div className="text-gray-400 text-sm">{testimonial.company}</div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/testimonials" variant="outline" size="lg">
              Read More Testimonials
            </Button>
          </div>
        </AnimatedSection>
      </Section>

      {/* FAQ Section */}
      <Section>
        <AnimatedSection>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300">
                Everything you need to know about my SEO services.
              </p>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <Card key={index} className="border-l-4 border-l-primary-600">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{faq.question}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{faq.answer}</p>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Button href="/contact" size="lg">
                Have More Questions? Contact Me
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </Section>

      {/* CTA Section */}
      <Section dark>
        <AnimatedSection>
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Ready to Dominate Search Results?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Let's discuss how SEO can transform your business growth. Get your free audit today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" size="lg">
                Get Your Free SEO Audit
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Schedule a Consultation
              </Button>
            </div>
          </div>
        </AnimatedSection>
      </Section>
    </>
  )
}
