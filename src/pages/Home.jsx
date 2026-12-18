import React from 'react'
import { Link } from 'react-router-dom'
import {
  Section,
  ServiceCard,
  TestimonialCard,
  Button,
} from '../components'

const services = [
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'AI Workflow Automation',
    description: 'Streamline operations with custom n8n workflows, AI agents, and process automation that eliminate manual work.',
    path: '/services/ai-automation',
    features: ['n8n/Make/Zapier workflows', 'AI agent integration', 'Custom API connectors', 'Monitoring & analytics'],
    // featured: true, highlights the card
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Lead Generation',
    description: 'B2B and B2C lead generation systems that deliver qualified prospects through multi-channel outreach and automation.',
    path: '/services/lead-generation',
    features: ['LinkedIn & email outreach', 'Data enrichment', 'Lead scoring & qualification', 'CRM integration'],
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    description: 'Modern, performant websites and web applications built with React, Next.js, and best practices.',
    path: '/services/web-development',
    features: ['React/Next.js apps', 'E-commerce solutions', 'CMS integration', 'Performance optimization'],
  },
  {
    icon: (
      <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 3.6V12a2 2 0 01-2 2H4a2 2 0 01-2-2V3.6M22 3.6V12a2 2 0 01-2 2h-4a2 2 0 01-2-2V3.6M12 16v6m-6-6h12" />
      </svg>
    ),
    title: 'Website Maintenance',
    description: 'Ongoing support, security updates, performance monitoring, and content management for your digital presence.',
    path: '/services/website-maintenance',
    features: ['Security patches', 'Uptime monitoring', 'Content updates', 'Backup & recovery'],
  },
]

const testimonials = [
  {
    quote: 'BuildFlow automated our entire client onboarding process. What used to take 3 hours now takes 15 minutes. Incredible ROI.',
    author: 'Sarah Chen',
    role: 'Founder',
    company: 'ScaleUp Consulting',
    avatar: 'SC',
  },
  {
    quote: 'Their lead gen system filled our pipeline with 40+ qualified meetings in the first month. Best investment we made this year.',
    author: 'Marcus Johnson',
    role: 'VP Sales',
    company: 'TechFlow Inc',
    avatar: 'MJ',
  },
  {
    quote: 'Our new website loads in under 1s and conversions jumped 34%. The team understood our brand perfectly.',
    author: 'Emily Rodriguez',
    role: 'Marketing Director',
    company: 'GreenLeaf Commerce',
    avatar: 'ER',
  },
]

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '30%', label: 'Avg. Efficiency Gain' },
  { value: '24/7', label: 'Support Available' },
]

const whyUs = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Security First',
    desc: 'Enterprise-grade security practices baked into every automation and website we build.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Speed to Value',
    desc: 'Rapid prototyping and iterative delivery mean you see results in weeks, not months.',
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Ongoing Partnership',
    desc: 'We stick around. Maintenance, optimization, and strategic guidance long after launch.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-surface-50 pt-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-mesh" />
        <div className="absolute inset-0 bg-grid opacity-40" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-brand-200/40 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-accent-200/40 blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-sage-200/40 blur-3xl animate-pulse delay-500" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            {/* <div className="reveal mb-8 inline-flex items-center gap-2 rounded-full bg-white/80 backdrop-blur-sm border border-surface-200 px-5 py-2 text-sm font-medium text-surface-700 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500" />
              </span>
              Now accepting new clients for Q1 2025
            </div> */}

            {/* Headline */}
            <h1 className="reveal mb-8 text-4xl sm:text-5xl lg:text-7xl font-display font-bold tracking-tight leading-tight">
              <span className="text-gold">Automate. Accelerate. Achieve.</span>
            </h1>

            {/* Subheadline */}
            <p className="reveal mb-12 text-lg sm:text-xl text-surface-600 leading-relaxed max-w-3xl mx-auto">
              BuildFlow Agency helps growing businesses scale with AI workflow automation,
              targeted lead generation, and modern web development. We build systems that work
              while you sleep.
            </p>

            {/* CTA Buttons */}
            <div className="reveal flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact">
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  Start Your Project
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  View Our Work
                </Button>
              </Link>
            </div>


            {/* no.of Projects Delivered, CLient satisfaction, 24/7 Support cards */}
            {/* <div className="reveal mt-16 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-sm text-surface-600">
                {[
                  ['50+', 'Projects Delivered'],
                  ['98%', 'Client Satisfaction'],
                  ['24/7', 'Support Available'],
                ].map(([value, label]) => (
                  <div key={label} className="flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/80 px-4 py-2 backdrop-blur-sm">
                    <svg className="h-5 w-5 text-brand-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-semibold text-surface-900">{value}</span> {label}
                  </div>
                ))}
              </div> */}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-surface-200 flex items-center justify-center shadow-sm">
            <svg className="h-4 w-4 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <Section id="services" className="relative bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 mb-4">
              Core Offerings
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-surface-950">
              Services That <span className="text-gold">Scale With You</span>
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-surface-600 leading-relaxed">
              Four core offerings, infinite combinations. Pick what you need today, expand when you're ready.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.title} service={{ ...service, index: i }} />
            ))}
          </div>
          <div className="mt-12 text-center reveal">
            <Link to="/services">
              <Button variant="secondary" className="text-lg px-8 py-3">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Why Us Section */}
      <Section id="why-us" className="relative bg-surface-50">
        <div className="absolute inset-0 bg-dots opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 via-transparent to-accent-50/50" />
        <div className="relative">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 mb-4">
              Our Approach
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-surface-950">
              Why Choose <span className="text-gold">BuildFlow?</span>
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-surface-600 leading-relaxed">
              We don't just build tools — we build partnerships that drive measurable results.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {whyUs.map((item, i) => (
              <div key={i} className="reveal text-center p-8">
                <div className="tile-icon mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl">
                  {item.icon}
                </div>
                <h3 className="mb-3 text-xl font-display font-bold text-surface-950">{item.title}</h3>
                <p className="text-surface-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* <Section id="stats" className="relative overflow-hidden bg-surface-950 text-white">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="relative grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="reveal px-4 py-4">
              <div className="text-gold mb-2 text-4xl font-display font-bold sm:text-5xl">
                {stat.value}
              </div>
              <div className="font-medium text-surface-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </Section> */}

      {/* Testimonials Section */}
      <Section id="testimonials" className="relative bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="relative">
          <div className="text-center max-w-3xl mx-auto mb-16 reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-medium text-brand-700 mb-4">
              Client Stories
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold tracking-tight text-surface-950">
              Trusted by <span className="text-gold">Growing Teams</span>
            </h2>
            <p className="mt-4 text-lg sm:text-xl text-surface-600 leading-relaxed">
              Real results from real clients who partnered with us.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={i} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section id="cta" className="relative overflow-hidden bg-surface-950">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="absolute top-0 right-0 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-sage-500/15 blur-3xl" />
        <div className="relative mx-auto max-w-3xl text-center reveal">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-white/5 px-4 py-1.5 text-sm font-medium text-brand-100 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-300 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-300" />
            </span>
            Free Discovery Call
          </div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Ready to <span className="text-gold">Build, Automate &amp; Scale?</span>
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-surface-300">
            Let's build something great together. Book a free discovery call and see what's possible.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start Your Project
              </Button>
            </Link>
            <Link to="/portfolio">
              <Button variant="onDark" size="lg" className="w-full sm:w-auto">
                See Our Work
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}