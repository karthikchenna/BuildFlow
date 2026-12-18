import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Section, Button } from '../components'

const serviceData = {
  'ai-automation': {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'AI Workflow Automation',
    tagline: 'Custom n8n workflows, AI agents, and process automation that eliminate manual work',
    description: 'We design, build, and maintain intelligent automation systems using n8n, Make, Zapier, and custom AI agents. From simple data sync to complex multi-step workflows with decision logic, we handle the full lifecycle — architecture, development, testing, deployment, and ongoing optimization.',
    features: [
      'n8n / Make / Zapier workflow development',
      'AI agent orchestration (LangChain, custom agents)',
      'Custom API integrations & webhook handlers',
      'Data transformation & enrichment pipelines',
      'Scheduled & event-driven automation triggers',
      'Error handling, retry logic & alerting',
      'Comprehensive documentation & team training',
      'Version control & CI/CD for workflows',
    ],
    outcomes: [
      { metric: '80%+', label: 'Reduction in manual processing time' },
      { metric: '24/7', label: 'Operation without human operators' },
      { metric: '0', label: 'Error data transfer between systems' },
      { metric: '∞', label: 'Scalable workflows that grow with you' },
    ],
    techStack: ['n8n', 'Make', 'Zapier', 'LangChain', 'OpenAI API', 'Anthropic API', 'REST/GraphQL', 'Webhooks', 'PostgreSQL', 'Redis'],
    useCases: [
      'Lead routing & enrichment from web forms',
      'Invoice processing & accounting sync',
      'Content generation & publishing pipelines',
      'Customer onboarding automation',
      'Report generation & distribution',
      'E-commerce order processing & fulfillment',
      'HR workflow automation (onboarding, offboarding)',
      'IT ticket triage & routing',
    ],
    process: [
      { step: '1', title: 'Audit & Map', desc: 'We map your current processes, identify automation candidates, and calculate ROI.' },
      { step: '2', title: 'Architecture', desc: 'Tool selection, data flow design, error handling strategy, and security review.' },
      { step: '3', title: 'Build & Test', desc: 'Iterative development in staging with real data, comprehensive test coverage.' },
      { step: '4', title: 'Deploy & Train', desc: 'Production deployment, monitoring setup, and hands-on team training.' },
      { step: '5', title: 'Optimize', desc: 'Monthly performance reviews, workflow refinements, and new automation opportunities.' },
    ],
    faq: [
      { q: 'What tools do you use for automation?', a: 'Primarily n8n (self-hosted or cloud), Make, and Zapier. For AI agents, we use LangChain with OpenAI/Anthropic APIs. We recommend the best tool for your specific use case and budget.' },
      { q: 'Can you work with our existing tools?', a: 'Yes. We integrate with 300+ services via native nodes, HTTP requests, or custom API connectors. If it has an API, we can automate it.' },
      { q: 'How long does implementation take?', a: 'Simple workflows: 1-2 weeks. Complex multi-system automations: 4-8 weeks. We provide a detailed timeline after discovery.' },
      { q: 'Do you provide ongoing support?', a: 'Yes. We offer maintenance plans covering monitoring, updates, error resolution, and new workflow development.' },
    ],
  },
  'lead-generation': {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Lead Generation',
    tagline: 'B2B & B2C lead gen systems with multi-channel outreach that fill your pipeline',
    description: 'We build predictable, scalable lead generation engines combining LinkedIn automation, cold email infrastructure, data enrichment, and CRM integration. Every system is customized to your ICP, value proposition, and sales process.',
    features: [
      'LinkedIn automation & hyper-personalized outreach',
      'Cold email infrastructure with deliverability optimization',
      'B2B data enrichment (Apollo, Clay, Clearbit, etc.)',
      'Lead scoring & qualification frameworks',
      'CRM setup & pipeline automation (HubSpot, Pipedrive, Salesforce)',
      'A/B tested sequences, copywriting, & send-time optimization',
      'Multi-channel sequences (Email + LinkedIn + Phone)',
      'Monthly reporting, analytics, & continuous optimization',
    ],
    outcomes: [
      { metric: '3-5x', label: 'More qualified meetings per month' },
      { metric: '100%', label: 'Automated prospecting at scale' },
      { metric: '95%+', label: 'Email deliverability rate' },
      { metric: 'Full', label: 'Funnel visibility & attribution' },
    ],
    techStack: ['LinkedIn API', 'Clay', 'Apollo.io', 'Instantly', 'Smartlead', 'HubSpot', 'Pipedrive', 'Salesforce', 'ZeroBounce', 'Mailgun'],
    useCases: [
      'B2B SaaS outbound to decision makers',
      'Agency/client services lead generation',
      'High-ticket consulting pipeline building',
      'Recruiting & talent acquisition outreach',
      'Partnership & BD prospecting',
      'Event/webinar follow-up automation',
      'Account-based marketing (ABM) campaigns',
      'Re-engagement of cold CRM contacts',
    ],
    process: [
      { step: '1', title: 'ICP & Strategy', desc: 'Define ideal customer profile, value props, messaging angles, and channel mix.' },
      { step: '2', title: 'Infrastructure Setup', desc: 'Domain warming, email infrastructure, LinkedIn safety, CRM configuration.' },
      { step: '3', title: 'Data & Enrichment', desc: 'Build targeted lists, enrich with firmographic/technographic data, verify contacts.' },
      { step: '4', title: 'Launch & Iterate', desc: 'Deploy sequences, A/B test copy/timing, optimize based on reply/meeting rates.' },
      { step: '5', title: 'Scale & Handoff', desc: 'Scale winning sequences, document playbooks, train your SDR team if needed.' },
    ],
    faq: [
      { q: 'Is this compliant with LinkedIn/email regulations?', a: 'Yes. We follow LinkedIn\'s terms of service (rate limits, personalization requirements) and CAN-SPAM/GDPR for email. We use safe sending practices and never spam.' },
      { q: 'What results can I expect in month 1?', a: 'Typically 10-30 qualified conversations depending on your market, offer, and list quality. We set realistic KPIs during strategy.' },
      { q: 'Do I need a CRM already?', a: 'No. We can set up HubSpot, Pipedrive, or your preferred CRM as part of the engagement.' },
      { q: 'Can you write the outreach copy?', a: 'Yes. Our team includes conversion copywriters who craft personalized, value-first sequences tested for your market.' },
    ],
  },
  'web-development': {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    tagline: 'Modern React/Next.js websites & web applications built for performance and conversion',
    description: 'We build fast, accessible, and conversion-focused digital experiences using React, Next.js, and modern tooling. From marketing websites to complex web applications, we deliver production-ready code with clean architecture.',
    features: [
      'React / Next.js / Remix application development',
      'Headless CMS integration (Contentful, Sanity, Strapi, WordPress)',
      'E-commerce solutions (Shopify, Medusa, custom cart)',
      'Authentication, user dashboards & member areas',
      'Custom API development & third-party integrations',
      'Performance optimization (Core Web Vitals, 90+ Lighthouse)',
      'Accessibility compliance (WCAG 2.1 AA)',
      'SEO technical foundation & structured data',
      'Component library & design system setup',
      'Automated testing (unit, integration, E2E)',
    ],
    outcomes: [
      { metric: '< 1s', label: 'Page load times (Core Web Vitals)' },
      { metric: '90+', label: 'Lighthouse performance score' },
      { metric: '100%', label: 'Mobile-first responsive' },
      { metric: 'WCAG AA', label: 'Accessibility compliant' },
    ],
    techStack: ['React 18', 'Next.js 14', 'TypeScript', 'Tailwind CSS', 'Vercel', 'PostgreSQL', 'Prisma', 'NextAuth', 'React Hook Form', 'Zod', 'Playwright', 'Storybook'],
    useCases: [
      'High-converting marketing websites',
      'SaaS dashboards & customer portals',
      'Headless e-commerce storefronts',
      'Content-rich publishing platforms',
      'Marketplace & multi-vendor platforms',
      'Internal tools & admin panels',
      'Progressive Web Apps (PWA)',
      'Website migrations & replatforming',
    ],
    process: [
      { step: '1', title: 'Discovery & Strategy', desc: 'Requirements gathering, user journey mapping, tech stack decisions, timeline.' },
      { step: '2', title: 'Design & Architecture', desc: 'Wireframes, design system, component architecture, data models, API contracts.' },
      { step: '3', title: 'Development', desc: 'Iterative sprints, component library, CMS setup, API integration, testing.' },
      { step: '4', title: 'QA & Optimization', desc: 'Cross-browser testing, performance audit, accessibility audit, security review.' },
      { step: '5', title: 'Launch & Support', desc: 'Production deploy, DNS, monitoring, analytics, 30-day post-launch support.' },
    ],
    faq: [
      { q: 'Do you design or only develop?', a: 'We partner with UI/UX designers for custom designs, or we can implement your existing Figma/Sketch files. We also offer design-system-based development using our component library.' },
      { q: 'What CMS do you recommend?', a: 'Contentful and Sanity for enterprise, Strapi for self-hosted, WordPress for content-heavy sites. We\'re CMS-agnostic and recommend based on your needs.' },
      { q: 'Can you work with our existing codebase?', a: 'Yes. We can audit, refactor, add features, or migrate legacy React/Next.js applications.' },
      { q: 'Do you provide hosting?', a: 'We deploy to Vercel (recommended for Next.js) or your preferred cloud. We configure CI/CD, preview deployments, and monitoring.' },
    ],
  },
  'website-maintenance': {
    icon: (
      <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 3.6V12a2 2 0 01-2 2H4a2 2 0 01-2-2V3.6M22 3.6V12a2 2 0 01-2 2h-4a2 2 0 01-2-2V3.6M12 16v6m-6-6h12" />
      </svg>
    ),
    title: 'Website Maintenance & Support',
    tagline: 'Proactive monitoring, security updates, performance optimization & content management',
    description: 'Keep your digital assets secure, fast, and up-to-date without draining your team. We provide proactive monitoring, regular security patches, performance optimization, and a dedicated point of contact for all your web needs.',
    features: [
      'Security patches & dependency updates (weekly)',
      'Uptime monitoring with 99.9% SLA & instant alerts',
      'Automated daily backups with recovery testing',
      'Performance monitoring & Core Web Vitals tracking',
      'Content updates, blog posts, & minor enhancements',
      'SSL certificate management & renewal',
      'Monthly health reports with actionable insights',
      'Priority support response (< 4 business hours)',
      'Emergency hotfix deployment',
      'Technical SEO monitoring & fixes',
    ],
    outcomes: [
      { metric: '0', label: 'Unplanned downtime incidents' },
      { metric: '100%', label: 'Security patches applied on schedule' },
      { metric: '< 4h', label: 'Priority support response time' },
      { metric: 'Predictable', label: 'Monthly budget — no surprise bills' },
    ],
    techStack: ['Vercel/Netlify/AWS', 'Datadog/Sentry/LogRocket', 'GitHub Actions', 'Dependabot/Renovate', 'Cloudflare', 'UptimeRobot', 'PagerDuty'],
    useCases: [
      'Marketing websites needing regular content updates',
      'SaaS platforms requiring 99.9% uptime',
      'E-commerce sites with PCI compliance needs',
      'High-traffic publishing platforms',
      'Multi-site brand portfolios',
      'Legacy site modernization & maintenance',
    ],
    process: [
      { step: '1', title: 'Audit & Onboard', desc: 'Complete technical audit, access setup, monitoring installation, baseline metrics.' },
      { step: '2', title: 'Secure & Stabilize', desc: 'Apply critical patches, configure backups, harden security, document architecture.' },
      { step: '3', title: 'Monitor & Maintain', desc: 'Ongoing monitoring, weekly updates, monthly reports, content request queue.' },
      { step: '4', title: 'Optimize & Evolve', desc: 'Quarterly performance reviews, technical debt reduction, feature enhancements.' },
      { step: '5', title: 'Strategic Partnership', desc: 'Roadmap planning, technology migration advice, scaling strategy.' },
    ],
    faq: [
      { q: "What's included in the monthly fee?", a: 'Monitoring, security updates, backups, uptime SLA, content updates (up to 5 hrs/mo), monthly report, and priority support. Custom plans available.' },
      { q: 'What if my site goes down at 2 AM?', a: 'Our monitoring alerts us instantly. We investigate and deploy fixes per our SLA. Critical issues get immediate attention.' },
      { q: 'Do you support WordPress/Webflow/Shopify?', a: 'Yes. We maintain sites on WordPress, Webflow, Shopify, Next.js, and custom stacks. Platform-specific expertise included.' },
      { q: 'Can you handle content updates?', a: 'Absolutely. Blog posts, product updates, copy changes, image swaps — just send us the content and we\'ll publish it.' },
    ],
  },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = serviceData[slug]

  if (!service) {
    return (
      <Section className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Service Not Found</h1>
          <p className="mt-2 text-gray-600">The service you're looking for doesn't exist.</p>
          <a href="/services" className="mt-6 inline-block text-brand-600 hover:underline">Back to Services</a>
        </div>
      </Section>
    )
  }

  return (
    <>
      <Section id="hero" className="bg-grid pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center reveal">
          <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-600 mx-auto">
            {service.icon}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
            {service.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            {service.tagline}
          </p>
        </div>
      </Section>

      <Section id="overview" className="bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg text-gray-700 reveal">
            <p>{service.description}</p>
          </div>
        </div>
      </Section>

      <Section id="features" className="bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">What's Included</h2>
            <p className="mt-2 text-gray-600">Every engagement includes these core deliverables</p>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {service.features.map((feature, i) => (
              <div key={i} className="reveal flex items-start gap-3 p-4 bg-white rounded-xl border border-gray-100">
                <svg className="mt-0.5 h-5 w-5 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="outcomes" className="bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Typical Outcomes</h2>
            <p className="mt-2 text-gray-600">Results our clients see after implementation</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.outcomes.map((outcome, i) => (
              <div key={i} className="reveal text-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="text-3xl sm:text-4xl font-bold text-brand-600">{outcome.metric}</div>
                <div className="mt-2 text-gray-600">{outcome.label}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="tech" className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Technology Stack</h2>
          </div>
          <div className="reveal flex flex-wrap justify-center gap-3">
            {service.techStack.map((tech, i) => (
              <span key={i} className="px-4 py-1.5 rounded-full bg-white text-sm font-medium text-gray-700 border border-gray-200">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="use-cases" className="bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Common Use Cases</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {service.useCases.map((useCase, i) => (
              <div key={i} className="reveal flex items-center gap-3 p-4 rounded-xl bg-gray-50 border border-gray-100">
                <svg className="h-5 w-5 text-brand-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                <span className="text-gray-700">{useCase}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="process" className="bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Our Process</h2>
            <p className="mt-2 text-gray-600">From discovery to ongoing optimization</p>
          </div>
          <div className="space-y-6">
            {service.process.map((step, i) => (
              <div key={i} className="reveal relative flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
                <div className="pt-1">
                  <h3 className="text-lg font-bold text-gray-900">{step.title}</h3>
                  <p className="mt-1 text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="faq" className="bg-white">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">Frequently Asked Questions</h2>
          </div>
          <dl className="space-y-4">
            {service.faq.map((item, i) => (
              <div key={i} className="reveal border border-gray-200 rounded-xl overflow-hidden">
                <dt className="px-6 py-4 bg-gray-50 font-semibold text-gray-900 cursor-pointer">{item.q}</dt>
                <dd className="px-6 py-4 text-gray-600 leading-relaxed">{item.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="cta" className="relative overflow-hidden bg-surface-950 text-white">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="relative mx-auto max-w-3xl text-center reveal">
          <h2 className="text-3xl font-bold sm:text-4xl">Ready to Get Started?</h2>
          <p className="mt-4 text-lg text-surface-300">
            Let's discuss your specific needs and outline a custom solution.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">
                Start a Project
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="onDark" size="lg" className="w-full sm:w-auto">
                View Other Services
              </Button>
            </Link>
          </div>
        </div>
      </Section>
    </>
  )
}