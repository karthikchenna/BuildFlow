import React from 'react'
import { Link } from 'react-router-dom'
import { Section, Button } from '../components'

const values = [
  {
    title: 'Automation First',
    desc: 'We believe repetitive work should be automated. Every solution we build starts with the question: "Can this run without human intervention?"',
  },
  {
    title: 'Transparent Partnership',
    desc: 'No hidden fees, no vendor lock-in. You own the code, the workflows, and the data. We document everything for your team.',
  },
  {
    title: 'Continuous Improvement',
    desc: 'Launch is just the beginning. We monitor, optimize, and evolve your systems as your business grows and tools improve.',
  },
  {
    title: 'Practical Innovation',
    desc: 'We use AI and automation where they add real value — not as buzzwords. Every feature ships with measurable ROI.',
  },
]

const team = [
  {
    name: 'Arjun Patel',
    role: 'Founder & CEO',
    bio: '10+ years building scalable web platforms and automation systems. Former senior engineer at a Fortune 500 tech company.',
    avatar: 'AP',
  },
  {
    name: 'Priya Sharma',
    role: 'Lead Automation Engineer',
    bio: 'Certified n8n expert with deep experience in AI agent orchestration and complex workflow architecture.',
    avatar: 'PS',
  },
  {
    name: 'Rajesh Kumar',
    role: 'Full-Stack Developer',
    bio: 'React/Next.js specialist focused on performance, accessibility, and developer experience.',
    avatar: 'RK',
  },
  {
    name: 'Anita Desai',
    role: 'Growth & Lead Gen Strategist',
    bio: 'Data-driven marketer who has generated 10,000+ qualified leads for B2B SaaS and service businesses.',
    avatar: 'AD',
  },
]

const timeline = [
  { year: '2022', title: 'Founded', desc: 'Started as a freelance automation consultancy helping local businesses.' },
  { year: '2023', title: 'First 10 Clients', desc: 'Delivered n8n workflows and lead gen systems with measurable ROI.' },
  { year: '2024', title: 'Team Expansion', desc: 'Hired specialists in web dev, AI automation, and growth strategy.' },
  { year: '2025', title: '50+ Projects', desc: 'Scaled to serve clients across 4 continents with 98% satisfaction.' },
]

export default function About() {
  return (
    <>
      <Section id="hero" className="bg-grid pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center reveal">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
            Building Systems That
            <span className="text-brand-600"> Work For You</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            BuildFlow Agency was founded on a simple belief: growing businesses shouldn't be
            held back by manual processes, outdated websites, or empty pipelines. We build
            the digital infrastructure that lets you focus on what matters — your customers.
          </p>
        </div>
      </Section>

      <Section id="mission" className="bg-white">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Mission</h2>
            <div className="mt-6 space-y-4 text-gray-600 leading-relaxed">
              <p>
                We help small and mid-sized businesses compete with enterprise-grade automation
                and web technology — without the enterprise price tag or complexity.
              </p>
              <p>
                Every project starts with understanding your unique workflow, your growth goals,
                and your team's capabilities. Then we design systems that fit — not generic
                templates that force you to adapt.
              </p>
              <p>
                The result? Automations that actually run, websites that convert, and lead
                pipelines that fill themselves. All maintained by a partner who's invested
                in your long-term success.
              </p>
            </div>
          </div>
          <div className="reveal relative mb-8 sm:mb-0">
            <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-brand-100 to-brand-300">
              <svg className="h-24 w-24 text-brand-700/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </div>
            <div className="absolute -bottom-4 right-4 rounded-xl border border-brand-100 bg-white p-5 shadow-lg sm:-bottom-6 sm:-right-6 sm:p-6">
              <div className="text-gold text-3xl font-display font-bold">15+</div>
              <div className="text-sm text-gray-600">Projects Delivered</div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="values" className="bg-gray-50">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Operating Principles</h2>
          <p className="mt-4 text-lg text-gray-600">These aren't just words on a wall — they guide every decision we make.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <div key={i} className="reveal rounded-2xl border border-brand-100 bg-white p-6 transition-colors hover:border-brand-300 hover:shadow-md">
              <h3 className="text-lg font-bold text-gray-900">{value.title}</h3>
              <p className="mt-3 text-gray-600">{value.desc}</p>
            </div>
          ))}
        </div>
      </Section>

          {/* Meet the Team Section */}
      {/* <Section id="team" className="bg-white">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Meet the Team</h2>
          <p className="mt-4 text-lg text-gray-600">Experts in automation, development, and growth — all under one roof.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <div key={i} className="reveal text-center">
              <div className="tile-icon mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full text-2xl font-bold">
                {member.avatar}
              </div>
              <h3 className="font-bold text-gray-900">{member.name}</h3>
              <p className="text-sm text-brand-600 font-medium">{member.role}</p>
              <p className="mt-2 text-sm text-gray-600">{member.bio}</p>
            </div>
          ))}
        </div>
      </Section> */}

          {/* JOURNEY CARDS */}
      {/* <Section id="journey" className="bg-gray-50">
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Journey</h2>
          <p className="mt-4 text-lg text-gray-600">From freelance consultancy to full-service agency.</p>
        </div>
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-brand-200 md:left-1/2 md:-translate-x-1/2" />
          {timeline.map((item, i) => (
            <div key={i} className="reveal relative mb-8 pl-12 md:mb-12 md:pl-0">
              <div className="absolute left-4 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-brand-500 md:left-1/2" />
              <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-10 md:text-right' : 'md:ml-auto md:pl-10'}`}>
                <div className="rounded-xl border border-brand-100 bg-white p-6 shadow-sm">
                  <div className="text-sm font-bold text-brand-700">{item.year}</div>
                  <h3 className="mt-1 font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-gray-600">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section> */}

      <Section id="cta" className="relative overflow-hidden bg-surface-950 text-white">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="relative mx-auto max-w-3xl text-center reveal">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to Work Together?</h2>
          <p className="mt-4 text-lg text-surface-300">
            Let's explore how automation and modern web tech can transform your business.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start a Conversation
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="onDark" size="lg" className="w-full sm:w-auto">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}