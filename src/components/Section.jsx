import React from 'react'

export default function Section({
  children,
  className = '',
  id,
  reveal = true,
  containerClass = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8',
}) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 lg:py-32 ${reveal ? 'reveal' : ''} ${className}`}
      role={id ? undefined : 'region'}
      aria-labelledby={id ? `${id}-heading` : undefined}
    >
      <div className={containerClass}>{children}</div>
    </section>
  )
}