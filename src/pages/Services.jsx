import React from 'react'
import { Link } from 'react-router-dom'
import { Section, ServiceCard, Button } from '../components'

const services = [
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'AI Workflow Automation',
    shortDesc: 'Custom n8n workflows, AI agents, and process automation',
    description: 'Eliminate manual work with intelligent automation. We design, build, and maintain custom workflows using n8n, Make, Zapier, and AI agents that integrate with your existing stack.',
    path: '/services/ai-automation',
    features: [
      'n8n / Make / Zapier workflow development',
      'AI agent orchestration (LangChain, custom)',
      'Custom API integrations & webhooks',
      'Data transformation & enrichment pipelines',
      'Scheduled & event-driven automation',
      'Error handling, monitoring & alerting',
      'Documentation & team training',
    ],
    outcomes: [
      '80%+ reduction in manual processing time',
      '24/7 operation without human operators',
      'Zero-error data transfer between systems',
      'Scalable workflows that grow with you',
    ],
    techStack: ['n8n', 'Make', 'Zapier', 'LangChain', 'OpenAI API', 'REST/GraphQL', 'Webhooks'],
    featured: true,
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Lead Generation',
    shortDesc: 'B2B & B2C lead gen systems with multi-channel outreach',
    description: 'Build a predictable pipeline of qualified prospects. We create automated lead generation systems combining LinkedIn outreach, cold email, data enrichment, and CRM integration.',
    path: '/services/lead-generation',
    features: [
      'LinkedIn automation & personalized outreach',
      'Cold email infrastructure & deliverability',
      'B2B data enrichment (Apollo, Clay, etc.)',
      'Lead scoring & qualification frameworks',
      'CRM setup & pipeline automation (HubSpot, Pipedrive)',
      'A/B tested sequences & copywriting',
      'Monthly reporting & optimization',
    ],
    outcomes: [
      '3-5x more qualified meetings per month',
      'Automated prospecting at scale',
      'Clean, enriched contact database',
      'Full funnel visibility & attribution',
    ],
    techStack: ['LinkedIn API', 'Clay', 'Apollo', 'Instantly', 'Smartlead', 'HubSpot', 'Pipedrive'],
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    shortDesc: 'Modern React/Next.js websites & web applications',
    description: 'Fast, accessible, and conversion-focused websites built with modern tooling. From marketing sites to complex web apps, we deliver production-ready code.',
    path: '/services/web-development',
    features: [
      'React / Next.js / Remix applications',
      'Headless CMS (Contentful, Sanity, Strapi)',
      'E-commerce (Shopify, Medusa, custom)',
      'Authentication & user dashboards',
      'API development & integration',
      'Performance optimization (Core Web Vitals)',
      'Accessibility (WCAG 2.1 AA)',
      'SEO technical foundation',
    ],
    outcomes: [
      'Sub-1s page loads (90+ Lighthouse)',
      'Mobile-first responsive design',
      'Scalable component architecture',
      'Easy content management for your team',
    ],
    techStack: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel', 'PostgreSQL', 'Prisma'],
  },
  {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 3.6V12a2 2 0 01-2 2H4a2 2 0 01-2-2V3.6M22 3.6V12a2 2 0 01-2 2h-4a2 2 0 01-2-2V3.6M12 16v6m-6-6h12" />
      </svg>
    ),
    title: 'Website Maintenance',
    shortDesc: 'Ongoing support, security, performance & content updates',
    description: 'Keep your digital assets secure, fast, and up-to-date. Proactive monitoring, regular updates, and a dedicated point of contact for all your web needs.',
    path: '/services/website-maintenance',
    features: [
      'Security patches & dependency updates',
      'Uptime monitoring (99.9% SLA)',
      'Automated daily backups & recovery testing',
      'Performance monitoring & optimization',
      'Content updates & minor enhancements',
      'SSL certificate management',
      'Monthly health reports',
      'Priority support response (< 4 hrs)',
    ],
    outcomes: [
      'Zero unplanned downtime',
      'Always up-to-date & secure',
      'Predictable monthly budget',
      'Team freed from technical debt',
    ],
    techStack: ['Vercel/Netlify', 'Datadog/Sentry', 'GitHub Actions', 'Dependabot', 'Cloudflare'],
  },
]

export default function Services() {
  return (
    <>
      <Section id="hero" className="relative bg-mesh pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-4xl mx-auto text-center reveal">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold tracking-tight text-surface-950">
            Services That
            <span className="text-brand-600"> Scale With You</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-surface-600 leading-relaxed">
            Four core offerings, infinite combinations. Pick what you need today,
            expand when you're ready.
          </p>
        </div>
      </Section>

      <Section id="services" className="relative bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="grid lg:grid-cols-2 gap-12">
          {services.map((service, i) => (
            <article key={service.title} className="reveal p-4 rounded-md  shadow-lg shadow-black-900">
              <div className="tile-icon mb-6 inline-flex h-16 w-16 items-center justify-center rounded-2xl">
                {service.icon}
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{service.title}</h2>
              <p className="mt-3 text-gray-600">{service.shortDesc}</p>
              <p className="mt-4 text-gray-700 leading-relaxed">{service.description}</p>
              <Link to={service.path}>
                <Button variant="primary" className="mt-6">Explore Details</Button>
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section id="process" className="relative bg-surface-50">
        <div className="absolute inset-0 bg-dots opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/50 via-transparent to-accent-50/50" />
        <div className="text-center max-w-3xl mx-auto mb-16 reveal">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">How We Work</h2>
          <p className="mt-4 text-lg text-gray-600">A proven process from discovery to delivery and beyond.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Discover', desc: 'Deep dive into your workflows, pain points, and goals.' },
            { step: '02', title: 'Design', desc: 'Architecture, tool selection, and implementation roadmap.' },
            { step: '03', title: 'Build', desc: 'Iterative development with weekly demos and feedback.' },
            { step: '04', title: 'Launch & Optimize', desc: 'Deploy, monitor, and continuously improve.' },
          ].map((item, i) => (
            <div key={i} className="reveal relative rounded-2xl border border-brand-100 bg-white p-6 shadow-sm">
              <div className="text-gold mb-4 text-4xl font-display font-bold">{item.step}</div>
              <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.desc}</p>
            </div>
          ))}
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
            Free Discovery Call
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Not Sure Where to Start?</h2>
          <p className="mt-4 text-lg text-brand-200 leading-relaxed">
            Book a free 30-minute discovery call. We'll map your biggest opportunities
            and outline a clear path forward — no obligation.
          </p>
          <div className="mt-8">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Book Discovery Call
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}