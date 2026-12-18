import React from 'react'
import { Link } from 'react-router-dom'
import { Section, Button } from '../components'

const openings = [
  {
    title: 'Automation Engineer',
    type: 'Contract or full-time',
    summary: 'Design and ship n8n, Make, and custom API workflows for client operations.',
  },
  {
    title: 'Full-Stack Developer',
    type: 'Contract or full-time',
    summary: 'Build React and Next.js sites that stay fast, accessible, and easy to maintain.',
  },
]

export default function Careers() {
  return (
    <>
      <Section id="hero" className="bg-grid pt-32 pb-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold tracking-tight text-surface-950 sm:text-5xl lg:text-6xl">
            Work at <span className="text-gold">BuildFlow</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-surface-600">
            We are a small team building automation, lead systems, and websites for growing businesses.
            If you like shipping useful systems more than slide decks, introduce yourself.
          </p>
        </div>
      </Section>

      <Section id="roles" className="bg-white">
        <div className="mx-auto grid max-w-3xl gap-4">
          {openings.map((role) => (
            <article key={role.title} className="rounded-2xl border border-brand-100 bg-gold-soft p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="font-display text-2xl font-bold text-surface-950">{role.title}</h2>
                <span className="text-sm font-medium text-brand-800">{role.type}</span>
              </div>
              <p className="mt-3 text-surface-600">{role.summary}</p>
            </article>
          ))}
          <div className="pt-4 text-center">
            <a href="mailto:agencybuildflowai@gmail.com?subject=BuildFlow%20application">
              <Button variant="primary" size="lg">Email your work</Button>
            </a>
            <p className="mt-4 text-sm text-surface-500">
              Send a short note and a link to something you built. We read every one.
            </p>
            <Link to="/contact" className="mt-6 inline-block text-sm font-semibold text-brand-700 hover:text-brand-900">
              Or use the contact form
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}
