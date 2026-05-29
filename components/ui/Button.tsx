import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ButtonProps {
  children?: React.ReactNode
  href?: string
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
}

export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 hover:shadow-lg'
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-600 to-emerald-500 text-white hover:scale-105',
    secondary: 'bg-gray-900 dark:bg-gray-800 text-white hover:bg-gray-800 dark:hover:bg-gray-700',
    outline: 'border-2 border-primary-600 text-primary-600 dark:text-primary-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-400 dark:hover:text-gray-900',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3',
    lg: 'px-8 py-4 text-lg',
  }

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {variant === 'primary' && <ArrowRight className="ml-2 w-4 h-4" />}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
      {variant === 'primary' && <ArrowRight className="ml-2 w-4 h-4" />}
    </button>
  )
}
