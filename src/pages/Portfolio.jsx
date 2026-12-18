import React from 'react'
import { Section, Button } from '../components'

const caseStudies = [
  {
    title: 'SaaS Onboarding Automation',
    client: 'ScaleUp Consulting',
    industry: 'B2B SaaS',
    challenge: 'Manual client onboarding taking 3+ hours per customer with frequent errors.',
    solution: 'Built n8n workflow integrating Typeform, HubSpot, Slack, and Google Workspace. Automated account provisioning, welcome sequences, and internal notifications.',
    results: ['95% reduction in onboarding time', 'Zero manual errors in 6 months', '40+ hours saved monthly'],
    metrics: { timeSaved: '40 hrs/mo', errorReduction: '100%', satisfaction: '98%' },
    tags: ['n8n', 'HubSpot', 'Slack', 'Google Workspace'],
    image: null,
  },
  {
    title: 'Outbound Lead Generation Engine',
    client: 'TechFlow Inc',
    industry: 'DevTools SaaS',
    challenge: 'Empty pipeline, SDR team spending 80% time on research not selling.',
    solution: 'Clay + Instantly + HubSpot stack. ICP modeling, data enrichment, multi-channel sequences, automated lead scoring and routing.',
    results: ['42 qualified meetings in month 1', '3.2% reply rate (industry avg 1%)', '$180k pipeline generated'],
    metrics: { meetings: '42/mo', replyRate: '3.2%', pipeline: '$180k' },
    tags: ['Clay', 'Instantly', 'HubSpot', 'Apollo'],
    image: null,
  },
  {
    title: 'Headless E-commerce Replatform',
    client: 'GreenLeaf Commerce',
    industry: 'D2C Sustainable Goods',
    challenge: 'Shopify Plus limitations on customization, slow page loads hurting conversion.',
    solution: 'Next.js 14 + Shopify Headless + Sanity CMS. Custom PDP, bundle builder, subscription logic. Deployed on Vercel with edge functions.',
    results: ['34% conversion rate increase', '0.8s LCP (from 3.2s)', '92 Lighthouse score'],
    metrics: { conversionLift: '34%', lcp: '0.8s', lighthouse: '92' },
    tags: ['Next.js', 'Shopify', 'Sanity', 'Vercel', 'Tailwind'],
    image: null,
  },
  {
    title: 'Enterprise Website Maintenance',
    client: 'Meridian Health Group',
    industry: 'Healthcare',
    challenge: 'Multi-site WordPress portfolio with security vulnerabilities and no monitoring.',
    solution: 'Consolidated monitoring (Datadog), automated security patches, daily backups, staging workflow, 24/7 alerting, monthly performance reports.',
    results: ['99.99% uptime achieved', 'Zero security incidents', '50% faster content publishing'],
    metrics: { uptime: '99.99%', incidents: '0', publishSpeed: '2x' },
    tags: ['WordPress', 'Datadog', 'Cloudflare', 'GitHub Actions'],
    image: null,
  },
  {
    title: 'AI Content Pipeline',
    client: 'ContentScale Agency',
    industry: 'Marketing Agency',
    challenge: 'Team of 8 writers producing 200 articles/mo with inconsistent quality and SEO.',
    solution: 'LangChain + OpenAI pipeline: keyword research → outline → draft → SEO optimization → human review → CMS publish. Integrated with Notion + Webflow.',
    results: ['3x content output', '40% SEO traffic increase', 'Consistent brand voice'],
    metrics: { outputIncrease: '3x', seoGrowth: '40%', consistency: '100%' },
    tags: ['LangChain', 'OpenAI', 'Notion', 'Webflow', 'n8n'],
    image: null,
  },
  {
    title: 'Recruiting Automation Platform',
    client: 'TalentBridge Partners',
    industry: 'Executive Search',
    challenge: 'Manual candidate sourcing, outreach, and tracking across 50+ active searches.',
    solution: 'n8n workflows for LinkedIn scraping, email finding, personalized outreach sequences, ATS sync (Lever), interview scheduling, and pipeline dashboards.',
    results: ['60% faster candidate pipeline', '5x outreach volume', '100% ATS data accuracy'],
    metrics: { speedGain: '60%', outreachVolume: '5x', dataAccuracy: '100%' },
    tags: ['n8n', 'LinkedIn', 'Lever', 'Apollo', 'SendGrid'],
    image: null,
  },
]

export default function Portfolio() {
  return (
    <>
      <Section id="hero" className="relative bg-mesh pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="max-w-4xl mx-auto text-center reveal">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
            Work That
            <span className="text-brand-600"> Speaks Volumes</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
            Real projects. Measurable results. See how we've helped businesses
            automate, grow, and scale.
          </p>
        </div>
      </Section>

      <Section id="case-studies" className="relative bg-white">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="space-y-16">
          {caseStudies.map((study, i) => (
            <article
              key={study.title}
              className={`reveal grid lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center">
                  {study.image ? (
                    <img src={study.image} alt={study.title} className="w-full h-full object-cover rounded-2xl" />
                  ) : (
                    <svg className="h-24 w-24 text-brand-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  )}
                </div>
              </div>
              <div className={i % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, ti) => (
                    <span key={ti} className="px-3 py-1 text-xs font-medium rounded-full bg-brand-50 text-brand-700">
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">{study.title}</h2>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6">
                  <span>{study.client}</span>
                  <span>•</span>
                  <span>{study.industry}</span>
                </div>
                <div className="space-y-4 text-gray-700 mb-6">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Challenge</h3>
                    <p>{study.challenge}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Solution</h3>
                    <p>{study.solution}</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 mb-6">
                  {study.results.map((result, ri) => (
                    <div key={ri} className="p-4 rounded-xl bg-gray-50 border border-gray-100">
                      <p className="text-sm text-gray-500">{result}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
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
            Let's Build Together
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">Have a Project in Mind?</h2>
          <p className="mt-4 text-lg text-brand-200 leading-relaxed">
            We'd love to hear about your challenges and explore how we can help.
          </p>
          <div className="mt-8">
            <a href="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start a Conversation
              </Button>
            </a>
          </div>
        </div>
      </Section>
    </>
  )
}