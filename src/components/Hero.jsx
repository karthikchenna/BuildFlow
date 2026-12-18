import React from 'react'
import { Link } from 'react-router-dom'
import Button from './Button'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-mesh pt-16 overflow-hidden">
      {/* Decorative gradient orbs */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-300/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-300/30 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-brand-400/20 blur-3xl animate-pulse delay-500" />
      </div>

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-grid opacity-50" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* <div className="reveal mb-6 inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-brand-200/50 px-4 py-1.5 text-sm font-medium text-brand-700 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
            </span>
            Now accepting new clients for Q1 2025
          </div> */}

          <h1 className="reveal mb-6 text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-surface-950 leading-tight">
            <span className="bg-gradient-to-r from-surface-900 via-brand-600 to-accent-600 bg-clip-text text-transparent font-bold">
              Automate. Accelerate. Achieve.
            </span>
          </h1>

          <p className="reveal mb-10 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            BuildFlow Agency helps growing businesses scale with AI workflow automation,
            targeted lead generation, and modern web development. We build systems that work
            while you sleep.
          </p>

          <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact">
              <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-3 shadow-lg shadow-brand-500/25">
                Start Your Project
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="secondary" className="w-full sm:w-auto text-lg px-8 py-3 bg-white/80 backdrop-blur-sm border border-brand-200 hover:bg-brand-50">
                View Our Work
              </Button>
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="reveal mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
            <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-brand-100">
              <svg className="h-5 w-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              50+ Projects Delivered
            </div>
            <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-brand-100">
              <svg className="h-5 w-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              98% Client Satisfaction
            </div>
            <div className="flex items-center gap-2 bg-white/60 backdrop-blur-sm rounded-full px-4 py-2 border border-brand-100">
              <svg className="h-5 w-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              24/7 Support Available
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-brand-100 flex items-center justify-center">
          <svg className="h-5 w-5 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}