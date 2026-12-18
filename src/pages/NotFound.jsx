import React from 'react'
import { Link } from 'react-router-dom'
import { Section, Button } from '../components'

export default function NotFound() {
  return (
    <Section className="min-h-[60vh] flex items-center justify-center pt-32">
      <div className="text-center reveal">
        <h1 className="text-9xl font-bold text-brand-100">404</h1>
        <h2 className="mt-4 text-3xl font-bold text-gray-900">Page Not Found</h2>
        <p className="mt-4 text-lg text-gray-600 max-w-md mx-auto">
          Sorry, we couldn't find the page you're looking for. It might have been moved
          or doesn't exist.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/">
            <Button variant="primary" className="w-full sm:w-auto">Go Home</Button>
          </Link>
          <Link to="/contact">
            <Button variant="secondary" className="w-full sm:w-auto">Contact Us</Button>
          </Link>
        </div>
      </div>
    </Section>
  )
}