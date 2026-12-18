import React from 'react'
import { Link } from 'react-router-dom'
import { Section, Button } from '../components'

export default function ThankYou() {
  return (
    <Section className="min-h-[60vh] flex items-center justify-center pt-32">
      <div className="text-center reveal">
        <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
          <svg className="h-10 w-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900">Thanks for Reaching Out!</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-md mx-auto">
          We've received your message and will get back to you within 24 hours.
          In the meantime, feel free to explore our work or read our latest insights.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/portfolio">
            <Button variant="primary" className="w-full sm:w-auto">View Our Work</Button>
          </Link>
          <Link to="/blog">
            <Button variant="secondary" className="w-full sm:w-auto">Read the Blog</Button>
          </Link>
          <Link to="/">
            <Button variant="ghost" className="w-full sm:w-auto">Back Home</Button>
          </Link>
        </div>
      </div>
    </Section>
  )
}