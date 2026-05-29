import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins' })

export const metadata: Metadata = {
  title: 'RankFlow Digital - SEO Consultant Bangladesh | Professional SEO Services',
  description: 'Expert SEO consultant in Bangladesh since 2021. Professional SEO services including audit, on-page, technical, local SEO. SEOClerks Level 2 Seller. Get your free audit today.',
  keywords: 'SEO consultant Bangladesh, SEO services Bangladesh, SEO expert Dhaka, SEO audit, technical SEO, local SEO, e-commerce SEO',
  authors: [{ name: 'Md. Mahbubur Rahman' }],
  openGraph: {
    title: 'RankFlow Digital - SEO Consultant Bangladesh',
    description: 'Expert SEO consultant in Bangladesh since 2021. Professional SEO services with proven results.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Header />
          <main className="min-h-screen">{children}</main>
          <WhatsAppButton />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
