import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'

const footerLinks = {
  services: [
    { label: 'AI Workflow Automation', path: '/services/ai-automation' },
    { label: 'Lead Generation', path: '/services/lead-generation' },
    { label: 'Web Development', path: '/services/web-development' },
    { label: 'Website Maintenance', path: '/services/website-maintenance' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Portfolio', path: '/portfolio' },
    // { label: 'Pricing', path: '/pricing' },
    { label: 'Blog', path: '/blog' },
    { label: 'Careers', path: '/careers' },
  ],
  resources: [
    { label: 'Case Studies', path: '/portfolio' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms of Service', path: '/terms' },
  ],
}

const socialLinks = [
  { name: 'Instagram', href: 'https://instagram.com/buildflow_agency', icon: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
    </svg>
  )},
  // { name: 'Twitter', href: 'https://twitter.com/buildflowagency', icon: (
  //   <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
  //     <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/>
  //   </svg>
  // )},
  // { name: 'LinkedIn', href: 'https://linkedin.com/company/buildflow-agency', icon: (
  //   <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
  //     <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  //   </svg>
  // )},
  { name: 'Email', href: 'mailto:agencybuildflowai@gmail.com', icon: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
    </svg>
  )},
]

export default function Footer() {
  return (
    <footer className="relative bg-surface-950 text-surface-300">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-mesh-dark" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-brand-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-accent-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 pb-0">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand & Contact */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center" aria-label="BuildFlow Agency Home">
              <Logo className="h-12 w-auto" />
            </Link>
            <p className="text-base leading-relaxed text-surface-400">
              We help small and growing businesses automate, accelerate, and achieve more
              with AI workflow automation, lead generation, and web services.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:agencybuildflowai@gmail.com"
                className="flex items-center gap-2 text-sm text-surface-300 hover:text-brand-200 transition-colors px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"
              >
                <svg className="h-5 w-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                agencybuildflowai@gmail.com
              </a>
              <a
                href="tel:+917674833207"
                className="flex items-center gap-2 text-sm text-surface-300 hover:text-brand-200 transition-colors px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10"
              >
                <svg className="h-5 w-5 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +91 76748 33207
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="mt-12 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Services</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.services.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-surface-400 hover:text-brand-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.company.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-surface-400 hover:text-brand-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Resources</h3>
                <ul className="mt-4 space-y-3">
                  {footerLinks.resources.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-surface-400 hover:text-brand-300 transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Connect</h3>
                <ul className="mt-4 space-y-3">
                  {socialLinks.map((social) => (
                    <li key={social.name}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-surface-400 hover:text-brand-300 transition-colors px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-brand-500/10 hover:border-brand-500/20"
                        aria-label={social.name}
                      >
                        {social.icon}
                        {social.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-white/10 pt-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-sm text-surface-500">
              © {new Date().getFullYear()} BuildFlow Agency. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/privacy" className="text-sm text-surface-500 hover:text-brand-300 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-surface-500 hover:text-brand-300 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}