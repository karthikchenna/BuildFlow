import React from 'react'

export default function TestimonialCard({ testimonial }) {
  const { quote, author, role, company, avatar } = testimonial

  return (
    <article className="flex h-full flex-col rounded-2xl border border-brand-100 bg-gradient-to-b from-white to-brand-50/70 p-8 shadow-sm hover:shadow-xl hover:border-brand-300 hover:-translate-y-1 transition-all duration-300">
      <div className="mb-4 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <svg key={i} className="h-5 w-5 text-brand-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <p className="mb-6 flex-1 text-surface-700 leading-relaxed">"{quote}"</p>
      <div className="flex items-center gap-4">
        <div className="tile-icon flex h-12 w-12 items-center justify-center rounded-full font-bold text-lg">
          {avatar || author.charAt(0)}
        </div>
        <div>
          <p className="font-semibold text-surface-950">{author}</p>
          <p className="text-sm text-surface-500">{role}{company && `, ${company}`}</p>
        </div>
      </div>
    </article>
  )
}