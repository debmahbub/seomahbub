'use client'

import { motion } from 'framer-motion'
import { Award, Clock, Users, Star, CheckCircle2, Target, Zap } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Section from '@/components/ui/Section'

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-display font-bold text-gray-900 dark:text-white mb-6">
              About Md. Mahbubur Rahman
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl">
              Your Dedicated SEO Partner for Sustainable Online Growth
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-6">
              My Journey
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              Hello! I'm Md. Mahbubur Rahman, a passionate SEO consultant based in Dhaka, Bangladesh. Since 2021, I've been helping businesses achieve their online visibility goals through strategic search engine optimization.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
              My SEO journey began in 2021 when I discovered the power of search engines in transforming businesses. What started as curiosity quickly turned into a passion as I helped my first clients achieve remarkable ranking improvements and traffic growth.
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
              Over the years, I've honed my skills through continuous learning, hands-on experience, and staying updated with the latest SEO trends and algorithm changes. I've had the privilege of working with diverse clients – from local businesses in Bangladesh to international e-commerce stores and digital agencies.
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
      </Section>

      {/* Philosophy */}
      <Section dark>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            My Philosophy
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            I believe SEO should be transparent, measurable, and focused on real business results. I don't chase vanity metrics – I focus on strategies that drive qualified traffic, increase conversions, and grow your revenue.
          </p>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <Card className="bg-gray-800 dark:bg-gray-700 border-gray-700 dark:border-gray-600">
              <Target className="w-12 h-12 text-primary-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Results-Driven</h3>
              <p className="text-gray-400">Focus on metrics that matter – traffic, rankings, conversions</p>
            </Card>
            <Card className="bg-gray-800 dark:bg-gray-700 border-gray-700 dark:border-gray-600">
              <Zap className="w-12 h-12 text-primary-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Transparent</h3>
              <p className="text-gray-400">Clear communication, honest reporting, no hidden tactics</p>
            </Card>
            <Card className="bg-gray-800 dark:bg-gray-700 border-gray-700 dark:border-gray-600">
              <Award className="w-12 h-12 text-primary-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Expertise</h3>
              <p className="text-gray-400">Marketplace-verified skills with proven track record</p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Marketplace Experience */}
      <Section>
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-gray-900 dark:text-white mb-4">
            Marketplace Credentials
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            My excellence is recognized across the world's most trusted freelance platforms.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <Card hover>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">SEOClerks</h3>
                <p className="text-primary-600 dark:text-primary-400">Level 2 Seller</p>
              </div>
            </div>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                150+ Orders Completed
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                100% Positive Feedback
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                Top Tier Status
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                Technical SEO Expert
              </li>
            </ul>
          </Card>
          <Card hover>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Fiverr</h3>
                <p className="text-primary-600 dark:text-primary-400">Top Rated Seller</p>
              </div>
            </div>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                100+ Projects Delivered
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                5-Star Rating Average
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                75% Repeat Client Rate
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                SEO Audit Specialist
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section dark>
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            I'm always excited to work with new clients and help them achieve their SEO goals. Whether you're a small business owner, e-commerce store, or digital agency, I'd love to discuss how we can work together.
          </p>
          <Button href="/contact" size="lg">
            Get In Touch
          </Button>
        </div>
      </Section>
    </>
  )
}
