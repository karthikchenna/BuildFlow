import React from 'react'

const variants = {
  primary:
    'bg-gold shadow-lg shadow-brand-700/25 hover:brightness-105 hover:-translate-y-0.5 focus:ring-brand-400',
  secondary:
    'border border-surface-300 bg-white text-surface-900 shadow-sm hover:border-brand-400 hover:bg-brand-50 hover:-translate-y-0.5 focus:ring-brand-400',
  ghost:
    'bg-transparent text-brand-800 hover:bg-brand-50 hover:-translate-y-0.5 focus:ring-brand-400',
  light:
    'bg-white text-brand-800 shadow-lg shadow-black/10 hover:bg-brand-50 hover:-translate-y-0.5 focus:ring-white',
  onDark:
    'border border-white/35 bg-white/10 text-white hover:bg-white hover:text-brand-900 hover:-translate-y-0.5 focus:ring-white',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
}

export default function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className = '',
  ...props
}) {
  const base = `inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`
  if (href) {
    return (
      <a href={href} className={base} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={base} {...props}>
      {children}
    </button>
  )
}
