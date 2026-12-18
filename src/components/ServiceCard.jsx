import React from 'react'
import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  const { icon, title, description, path, features, featured } = service

  return (
    <article
      className={`group relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 ${
        featured
          ? 'border-brand-300 bg-gold-soft shadow-xl shadow-brand-700/10'
          : 'border-surface-200 bg-white hover:border-brand-300 hover:shadow-xl hover:shadow-brand-700/10'
      } hover:bg-accent-200 cursor-pointer ` }
    >
      <div className="tile-icon mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl">
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-display font-bold text-surface-950">{title}</h3>
      <p className="mb-6 text-surface-600 leading-relaxed">{description}</p>
      {features && (
        <ul className="mb-6 space-y-2">
          {features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-surface-600">
              <svg className="h-4 w-4 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
      )}
      <Link
        to={path}
        className="mt-auto inline-flex items-center gap-2 font-semibold text-brand-700 hover:text-brand-900 transition-colors"
      >
        Learn more
        <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </article>
  )
}