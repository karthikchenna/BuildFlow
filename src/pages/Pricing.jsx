import React from 'react'
import { Section, Button } from '../components'

const plans = [
  {
    name: 'Starter',
    tagline: 'Perfect for first automation project',
    price: '$2,500',
    period: 'one-time',
    description: 'Single workflow or website project with 30-day support',
    features: [
      '1 custom n8n/Make workflow OR 5-page website',
      'Requirements gathering & architecture',
      'Development & testing',
      'Deployment & documentation',
      '30 days post-launch support',
      '1 revision round included',
    ],
    cta: 'Start Project',
    popular: false,
  },
  {
    name: 'Growth',
    tagline: 'For businesses scaling with automation',
    price: '$5,000',
    period: '/ month',
    description: 'Ongoing automation development + lead gen + web support',
    features: [
      'Up to 3 workflows/month OR 10-page website',
      'Lead generation system setup & management',
      'Weekly monitoring & optimization',
      'Priority support (< 24h response)',
      'Monthly strategy call',
      'Unlimited minor revisions',
      'Quarterly business review',
    ],
    cta: 'Start Growth Plan',
    popular: true,
  },
  {
    name: 'Enterprise',
    tagline: 'Full digital operations partner',
    price: '$12,000',
    period: '/ month',
    description: 'Dedicated team, unlimited automations, 24/7 coverage',
    features: [
      'Unlimited workflows & web projects',
      'Full lead gen engine (multi-channel)',
      '24/7 monitoring & incident response',
      'Dedicated Slack channel & account manager',
      'Custom SLA & uptime guarantees',
      'Security & compliance audits',
      'Team training & knowledge transfer',
      'Executive quarterly reviews',
      'Custom contract terms available',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
]

const addOns = [
  { name: 'Additional Workflow', price: '$800', desc: 'Per additional n8n/Make/Zapier workflow' },
  { name: 'Extra Website Pages', price: '$300', desc: 'Per additional page beyond plan limit' },
  { name: 'Lead Gen Channel', price: '$1,500', desc: 'Add LinkedIn OR email channel to Growth' },
  { name: 'Emergency Support', price: '$500', desc: '/month for 24/7 phone escalation' },
  { name: 'Custom Integration', price: 'Quote', desc: 'Custom API connector development' },
  { name: 'Team Training Workshop', price: '$1,200', desc: 'Half-day hands-on session for your team' },
]

const faqs = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes, you can upgrade or downgrade at any time. Changes take effect at the next billing cycle.',
  },
  {
    q: 'What\'s included in "post-launch support"?',
    a: 'Bug fixes, minor adjustments, and questions about using the delivered system. New features require a new scope.',
  },
  {
    q: 'Do you offer discounts for annual commitments?',
    a: 'Yes — 10% off Growth and 15% off Enterprise when paid annually. Contact us for details.',
  },
  {
    q: 'Who owns the code and workflows?',
    a: 'You do. All code, n8n workflows, configurations, and documentation are delivered to your repositories/accounts.',
  },
  {
    q: 'What if I need something not listed?',
    a: 'Our add-ons cover most needs. For custom requirements, we\'ll provide a fixed quote before starting.',
  },
  {
    q: 'How do payments work?',
    a: 'One-time projects: 50% upfront, 50% on delivery. Monthly plans: billed 1st of each month via Stripe/invoice.',
  },
]

export default function Pricing() {
  return (
    <>
      <Section id="hero" className="relative bg-mesh pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-4xl mx-auto text-center reveal">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-surface-950">
            Simple, Transparent
            <span className="text-brand-600"> Pricing</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-surface-600 leading-relaxed">
            Choose the plan that fits your stage. No hidden fees, no vendor lock-in,
            cancel anytime.
          </p>
        </div>
      </Section>

      <Section id="plans" className="relative bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, i) => (
              <article
                key={plan.name}
                className={`reveal relative rounded-2xl border p-8 ${
                  plan.popular
                    ? 'border-brand-300 bg-gold-soft shadow-xl shadow-brand-700/10 ring-2 ring-brand-200'
                    : 'border-surface-200 bg-white hover:border-brand-300 hover:shadow-lg transition-all'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-gold inline-block rounded-full px-3 py-1 text-xs font-bold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                  <p className="mt-1 text-sm text-gray-500">{plan.tagline}</p>
                </div>
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">{plan.description}</p>
                </div>
                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-gray-700">
                      <svg className="mt-0.5 h-5 w-5 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="/contact">
                  <Button
                    variant={plan.popular ? 'primary' : 'secondary'}
                    className="w-full justify-center"
                  >
                    {plan.cta}
                  </Button>
                </a>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="addons" className="relative bg-surface-50">
        <div className="absolute inset-0 bg-dots opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 via-transparent to-accent-50/50" />
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Add-Ons & Extras</h2>
            <p className="mt-2 text-gray-600">Customize your plan with additional services</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addOns.map((addon, i) => (
              <div key={i} className="reveal p-6 rounded-xl bg-white border border-gray-100">
                <h3 className="font-semibold text-gray-900">{addon.name}</h3>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-brand-600">{addon.price}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{addon.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="faq" className="relative bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Common Questions</h2>
          </div>
          <dl className="space-y-4">
            {faqs.map((item, i) => (
              <div key={i} className="reveal border border-gray-200 rounded-xl overflow-hidden">
                <dt className="px-6 py-4 bg-gray-50 font-semibold text-gray-900 cursor-pointer">{item.q}</dt>
                <dd className="px-6 py-4 text-gray-600 leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="cta" className="relative overflow-hidden bg-surface-950">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent-400/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-brand-300/20 blur-3xl" />
        <div className="relative text-center max-w-3xl mx-auto reveal">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-brand-100 mb-6 border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
            </span>
            Let's Build Together
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Need a <span className="text-accent-300">Custom Plan?</span></h2>
          <p className="mt-4 text-lg text-brand-200 leading-relaxed">
            Every business is unique. Let's design a package that fits your exact needs.
          </p>
          <div className="mt-8">
            <a href="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Get Custom Quote
              </Button>
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}