import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Section, Button } from '../components'

const faqs = [
  {
    category: 'General',
    items: [
      {
        q: 'What does BuildFlow Agency do?',
        a: 'We help businesses automate workflows, generate leads, and build/maintain modern web applications. Our core services: AI Workflow Automation (n8n, Make, Zapier, AI agents), Lead Generation (LinkedIn, cold email, data enrichment), Web Development (React, Next.js, headless CMS), and Website Maintenance (security, monitoring, content updates).',
      },
      {
        q: 'Who do you typically work with?',
        a: 'Small to mid-sized businesses, startups, agencies, and growing teams who want enterprise-grade automation and web tech without the enterprise complexity or cost. We work across industries — SaaS, e-commerce, professional services, healthcare, and more.',
      },
      {
        q: 'Where are you located?',
        a: 'We\'re a remote-first team with members across India and globally. We work with clients worldwide — time zones are rarely an issue with our async-first communication style.',
      },
      {
        q: 'How do I get started?',
        a: 'Book a free 30-minute discovery call via our Contact page. We\'ll discuss your challenges, outline opportunities, and propose a path forward — no obligation.',
      },
    ],
  },
  {
    category: 'AI Workflow Automation',
    items: [
      {
        q: 'What automation tools do you use?',
        a: 'Primarily n8n (self-hosted or cloud), Make, and Zapier. For AI agents, we use LangChain with OpenAI/Anthropic APIs. We recommend the best tool for your specific use case, budget, and technical requirements.',
      },
      {
        q: 'Can you automate processes that involve legacy systems without APIs?',
        a: 'Yes. We use RPA techniques, browser automation, email parsing, file watching, and database connectors to integrate with systems that lack modern APIs.',
      },
      {
        q: 'How long does a typical automation project take?',
        a: 'Simple workflows (1-3 steps): 1-2 weeks. Medium complexity (multi-system, branching logic): 3-6 weeks. Complex orchestrations (AI agents, custom integrations): 6-12 weeks. We provide a detailed timeline after discovery.',
      },
      {
        q: 'Do you provide training for our team?',
        a: 'Yes. Every engagement includes documentation and a training session. We also offer dedicated workshops (half-day or full-day) for deeper knowledge transfer.',
      },
      {
        q: 'What happens if a workflow breaks?',
        a: 'We build error handling, retry logic, and alerting into every workflow. On maintenance plans, we monitor and fix issues proactively. For one-time projects, we include 30 days of post-launch support.',
      },
    ],
  },
  {
    category: 'Lead Generation',
    items: [
      {
        q: 'Is your outreach compliant with regulations?',
        a: 'Yes. We follow LinkedIn\'s terms of service (rate limits, personalization) and CAN-SPAM/GDPR for email. We use safe sending practices, domain warming, and never send spam or purchase lists.',
      },
      {
        q: 'What results can I expect in the first month?',
        a: 'Typically 10-30 qualified conversations depending on your market, offer, and list quality. We set realistic KPIs during strategy and optimize weekly based on data.',
      },
      {
        q: 'Do I need an existing CRM?',
        a: 'No. We can set up HubSpot, Pipedrive, Salesforce, or your preferred CRM as part of the engagement. We also handle pipeline automation and reporting setup.',
      },
      {
        q: 'Who writes the outreach copy?',
        a: 'Our team includes conversion copywriters who craft personalized, value-first sequences. We A/B test subject lines, angles, and CTAs to optimize reply rates.',
      },
      {
        q: 'Can you target specific industries or roles?',
        a: 'Absolutely. We build ICP models with firmographic, technographic, and intent data. Targeting can be as broad or narrow as your strategy requires.',
      },
    ],
  },
  {
    category: 'Web Development',
    items: [
      {
        q: 'Do you design or only develop?',
        a: 'We partner with UI/UX designers for custom designs, or implement your existing Figma/Sketch/Adobe XD files. We also offer design-system-based development using our accessible component library.',
      },
      {
        q: 'What CMS do you recommend?',
        a: 'Contentful and Sanity for enterprise/team workflows, Strapi for self-hosted/control, WordPress for content-heavy editorial sites. We\'re CMS-agnostic and recommend based on your team, budget, and requirements.',
      },
      {
        q: 'Can you work with our existing codebase?',
        a: 'Yes. We audit, refactor, add features, fix bugs, improve performance, set up testing/CI/CD, or migrate legacy React/Next.js applications.',
      },
      {
        q: 'What about SEO and accessibility?',
        a: 'Every project includes technical SEO foundation (meta tags, structured data, sitemaps, robots.txt) and WCAG 2.1 AA accessibility compliance. We audit with Lighthouse, axe, and manual testing.',
      },
      {
        q: 'Do you provide hosting?',
        a: 'We deploy to Vercel (recommended for Next.js), Netlify, AWS, or your preferred cloud. We configure CI/CD, preview deployments, custom domains, SSL, and monitoring.',
      },
    ],
  },
  {
    category: 'Website Maintenance',
    items: [
      {
        q: 'What\'s included in the monthly maintenance fee?',
        a: 'Monitoring, security patches, dependency updates, automated backups, uptime SLA, content updates (up to 5 hrs/mo), monthly health report, and priority support (< 4h response). Custom plans available.',
      },
      {
        q: 'What if my site goes down at 2 AM?',
        a: 'Our monitoring (Datadog/Sentry/UptimeRobot) alerts us instantly. We investigate and deploy fixes per SLA. Critical issues get immediate attention regardless of time.',
      },
      {
        q: 'Do you support WordPress, Webflow, Shopify?',
        a: 'Yes. We maintain sites on WordPress, Webflow, Shopify, Next.js, and custom stacks. Platform-specific expertise is included in our maintenance plans.',
      },
      {
        q: 'Can you handle content updates?',
        a: 'Absolutely. Blog posts, product updates, copy changes, image swaps, page additions — just send us the content and we\'ll publish, optimize, and QA it.',
      },
      {
        q: 'What\'s your backup and recovery process?',
        a: 'Daily automated backups of code, database, and media. Weekly recovery testing on staging. RPO < 24h, RTO < 4h for standard plans; tighter SLAs available.',
      },
    ],
  },
  {
    category: 'Pricing & Engagement',
    items: [
      {
        q: 'How does pricing work?',
        a: 'One-time projects: fixed price (50% upfront, 50% on delivery). Monthly plans: recurring on the 1st. Add-ons: per-item pricing. Custom work: fixed quote after discovery. No hidden fees.',
      },
      {
        q: 'Can I switch plans later?',
        a: 'Yes. Upgrade or downgrade anytime. Changes take effect at the next billing cycle. No penalties.',
      },
      {
        q: 'Do you offer discounts?',
        a: '10% off Growth and 15% off Enterprise when paid annually. Volume discounts for multi-project engagements. Non-profit and education discounts available — ask us.',
      },
      {
        q: 'Who owns the deliverables?',
        a: 'You do. All code, workflows, configurations, documentation, and accounts are yours. We deliver to your repositories and help with knowledge transfer.',
      },
      {
        q: 'What\'s your refund policy?',
        a: 'Discovery calls are free. For paid engagements, we offer a 14-day satisfaction window on new projects — if we\'re not a fit, we refund the unused portion.',
      },
    ],
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', ...faqs.map(c => c.category)]

  const filteredFAQs = activeCategory === 'All'
    ? faqs.flatMap(c => c.items.map(item => ({ ...item, category: c.category })))
    : faqs.find(c => c.category === activeCategory)?.items.map(item => ({ ...item, category: activeCategory })) || []

  return (
    <>
      <Section id="hero" className="bg-grid pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center reveal">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
            Frequently Asked
            <span className="text-brand-600"> Questions</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
            Quick answers to common questions. Can't find what you're looking for?
            <a href="/contact" className="text-brand-600 hover:underline ml-1">Contact us</a>
          </p>
        </div>
      </Section>

      <Section id="categories" className="bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="reveal flex flex-wrap gap-2 justify-center mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat
                    ? 'bg-brand-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <dl className="space-y-4">
            {filteredFAQs.map((item, i) => (
              <div key={i} className="reveal border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full px-6 py-4 bg-gray-50 font-semibold text-gray-900 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-inset"
                  aria-expanded={openIndex === i}
                >
                  <span>{item.q}</span>
                  <svg className={`h-5 w-5 text-gray-400 flex-shrink-0 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openIndex === i && (
                  <dd className="px-6 pb-6 text-gray-600 leading-relaxed animate-fade-in">
                    {item.a}
                  </dd>
                )}
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="cta" className="relative overflow-hidden bg-surface-950 text-white">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="relative mx-auto max-w-3xl text-center reveal">
          <h2 className="text-3xl sm:text-4xl font-bold">Still Have Questions?</h2>
          <p className="mt-4 text-lg text-brand-100">
            Book a free discovery call and get personalized answers for your specific situation.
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

      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  )
}