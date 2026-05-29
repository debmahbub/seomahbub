# RankFlow Digital - SEO Agency Website

A modern, production-ready SEO agency website built with Next.js, TypeScript, and Tailwind CSS. Features a premium SaaS-style design with dark/light mode, professional animations, and conversion-focused UI.

## Features

- **Modern Design**: Premium SaaS-style design with gradient accents and glass effects
- **Dark/Light Mode**: Seamless theme switching with Next Themes
- **Responsive**: Mobile-first layout that works on all devices
- **Fast Loading**: Optimized for performance with Next.js
- **SEO Optimized**: Built-in SEO optimization and meta tags
- **Professional Animations**: Smooth transitions with Framer Motion
- **Conversion Focused**: Strategic CTAs and lead generation forms
- **WhatsApp Integration**: Floating WhatsApp button for instant contact

## Pages

- **Home**: Hero section, services preview, testimonials, FAQ, statistics
- **About**: Personal introduction, marketplace credentials, philosophy
- **Services**: Complete service catalog with 15+ SEO services
- **Portfolio**: Marketplace experience and client results showcase
- **Case Studies**: Detailed success stories with measurable results
- **Blog**: SEO insights and resources (with newsletter signup)
- **Contact**: Comprehensive contact form with service selection

## Tech Stack

- **Framework**: Next.js 14.1.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4.1
- **Animations**: Framer Motion 11.0.0
- **Icons**: Lucide React 0.344.0
- **Theme Management**: Next Themes 0.2.1
- **Utilities**: clsx, tailwind-merge

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
educare/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── blog/              # Blog page
│   ├── case-studies/      # Case studies page
│   ├── contact/           # Contact page
│   ├── portfolio/         # Portfolio page
│   ├── services/          # Services page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── WhatsAppButton.tsx # Floating WhatsApp button
│   ├── theme-provider.tsx # Theme context provider
│   └── ui/                # UI components
│       ├── Button.tsx     # Button component
│       ├── Card.tsx       # Card component
│       └── Section.tsx    # Section wrapper
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript config
├── tailwind.config.ts     # Tailwind config
├── postcss.config.js      # PostCSS config
└── next.config.js         # Next.js config
```

## Customization

### Branding

Update your branding information in:
- `app/layout.tsx` - Metadata and SEO
- `components/Header.tsx` - Logo and navigation
- `components/Footer.tsx` - Contact information
- `components/WhatsAppButton.tsx` - WhatsApp number

### Colors

Customize the color scheme in `tailwind.config.ts`:
- Primary colors (blue/sky)
- Navy colors (indigo)
- Emerald colors (green)

### Services

Update services in `app/services/page.tsx` to match your offerings.

### Contact Form

The contact form in `app/contact/page.tsx` is ready for integration with your preferred form service (Formspree, EmailJS, etc.).

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with one click

### Other Platforms

The project can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Digital Ocean
- Railway

## Performance

The website is optimized for:
- Fast initial load with Next.js static generation
- Optimized images and assets
- Minimal JavaScript bundle
- Core Web Vitals compliance

## SEO Features

- Semantic HTML structure
- Meta tags and Open Graph
- Responsive design
- Fast loading times
- Schema markup ready

## Support

For questions or support, contact:
- Email: mahbub@rankflowdigital.com
- WhatsApp: +880 1XXX-XXXXXX

## License

This project is proprietary software. All rights reserved.

---

**Built with ❤️ by Md. Mahbubur Rahman**
