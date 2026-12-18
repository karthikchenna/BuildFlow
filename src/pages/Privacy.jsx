import React from 'react'
import { Section } from '../components'

export default function Privacy() {
  return (
    <Section id="privacy" className="bg-white min-h-screen pt-32 pb-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 reveal">Privacy Policy</h1>
        <p className="mt-4 text-gray-600 reveal">Last updated: January 2025</p>

        <div className="mt-12 space-y-8">
          {[
            {
              title: '1. Information We Collect',
              content: `We collect information you provide directly to us, such as when you fill out a contact form, request a quote, or communicate with us. This may include your name, email address, phone number, company name, and project details. We also collect usage data automatically when you visit our website, including IP address, browser type, pages visited, and referral source.`
            },
            {
              title: '2. How We Use Your Information',
              content: `We use the information we collect to: respond to your inquiries and provide requested services; send you relevant information about our services (with your consent); improve our website and user experience; and comply with legal obligations.`
            },
            {
              title: '3. Information Sharing',
              content: `We do not sell your personal information. We may share information with: service providers who help us operate our website and business (hosting, analytics, email); when required by law or to protect our rights; and in connection with a business transfer (merger, acquisition).`
            },
            {
              title: '4. Cookies & Tracking',
              content: `Our website uses cookies and similar technologies for analytics (Google Analytics) and functionality. You can control cookies through your browser settings. Disabling cookies may affect website functionality.`
            },
            {
              title: '5. Data Security',
              content: `We implement reasonable security measures to protect your information. However, no internet transmission is 100% secure. We encourage you to use strong passwords and keep your credentials confidential.`
            },
            {
              title: '6. Your Rights',
              content: `Depending on your location, you may have rights to: access your personal data; request correction or deletion; object to processing; request data portability; and withdraw consent. Contact us to exercise these rights.`
            },
            {
              title: '7. International Transfers',
              content: `We are based in India. If you access our site from outside India, your data may be transferred to and processed in India, where data protection laws may differ from your jurisdiction.`
            },
            {
              title: '8. Third-Party Links',
              content: `Our website may contain links to third-party sites. We are not responsible for their privacy practices. Please review their policies before providing information.`
            },
            {
              title: '9. Children\'s Privacy',
              content: `Our services are not directed to children under 13. We do not knowingly collect personal information from children. If you believe we have collected such information, please contact us.`
            },
            {
              title: '10. Changes to This Policy',
              content: `We may update this policy periodically. We will post changes on this page with an updated "Last updated" date. Continued use of our site after changes constitutes acceptance.`
            },
            {
              title: '11. Contact Us',
              content: `Questions about this policy? Contact us at: agencybuildflowai@gmail.com or +91 76748 33207.`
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