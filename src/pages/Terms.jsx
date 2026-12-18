import React from 'react'
import { Section } from '../components'

export default function Terms() {
  return (
    <Section id="terms" className="bg-white min-h-screen pt-32 pb-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 reveal">Terms of Service</h1>
        <p className="mt-4 text-gray-600 reveal">Last updated: January 2025</p>

        <div className="mt-12 space-y-8">
          {[
            {
              title: '1. Acceptance of Terms',
              content: `By accessing and using BuildFlow Agency's website and services, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use our services.`
            },
            {
              title: '2. Services Description',
              content: `BuildFlow Agency provides: AI Workflow Automation (n8n, Make, Zapier, custom AI agents), Lead Generation (LinkedIn, email, data enrichment), Web Development (React, Next.js, CMS integration), Website Maintenance (monitoring, security, updates), and related consulting services. Specific deliverables, timelines, and pricing are defined in individual project agreements or statements of work.`
            },
            {
              title: '3. Client Responsibilities',
              content: `You agree to: provide accurate and complete information; grant necessary access to systems and accounts; respond to requests in a timely manner; use our services lawfully and ethically; and not reverse-engineer or resell our proprietary methodologies.`
            },
            {
              title: '4. Intellectual Property',
              content: `All custom code, workflows, configurations, documentation, and deliverables created for you are your property upon full payment. BuildFlow Agency retains rights to: our pre-existing frameworks, libraries, and methodologies; general knowledge and skills developed during engagements; and anonymized case studies for marketing (with your approval).`
            },
            {
              title: '5. Confidentiality',
              content: `Both parties agree to keep confidential all non-public information shared during the engagement, including business strategies, technical details, customer data, and pricing. This obligation survives termination of the agreement.`
            },
            {
              title: '6. Payment Terms',
              content: `One-time projects: 50% deposit upon agreement, 50% upon delivery. Monthly plans: billed on the 1st of each month via invoice or Stripe. Late payments incur 1.5% monthly interest. Work may be paused for payments overdue by 15+ days.`
            },
            {
              title: '7. Warranties & Disclaimers',
              content: `We warrant our services will be performed professionally and in accordance with agreed specifications. WE DISCLAIM ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE. We do not guarantee specific business outcomes (revenue, leads, rankings).`
            },
            {
              title: '8. Limitation of Liability',
              content: `Our total liability for any claim shall not exceed the fees paid by you in the 12 months preceding the claim. We are not liable for indirect, incidental, special, or consequential damages, including lost profits, data loss, or business interruption.`
            },
            {
              title: '9. Indemnification',
              content: `You agree to indemnify and hold BuildFlow Agency harmless from claims arising from: your content or data; your breach of these terms; your violation of laws or third-party rights; and your use of delivered systems.`
            },
            {
              title: '10. Termination',
              content: `Either party may terminate with 30 days written notice. Monthly plans: terminate anytime, effective end of billing period. One-time projects: termination fee equals work completed to date. Upon termination, we return all your data and credentials within 14 days.`
            },
            {
              title: '11. Force Majeure',
              content: `Neither party is liable for failures due to events beyond reasonable control: natural disasters, war, terrorism, government actions, internet outages, or third-party service failures.`
            },
            {
              title: '12. Governing Law & Disputes',
              content: `These terms are governed by the laws of India. Disputes will be resolved through good-faith negotiation, then binding arbitration in Bangalore, India, in English.`
            },
            {
              title: '13. General',
              content: `These terms constitute the entire agreement. Modifications require written agreement. If any provision is unenforceable, the remainder continues in effect. No waiver of rights unless in writing.`
            },
            {
              title: '14. Contact',
              content: `Questions about these terms? Contact us at: agencybuildflowai@gmail.com or +91 76748 33207.`
            },
          ].map((section, i) => (
            <div key={i} className="reveal">
              <h2 className="text-xl font-bold text-gray-900">{section.title}</h2>
              <p className="mt-2 text-gray-700 leading-relaxed whitespace-pre-wrap">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}