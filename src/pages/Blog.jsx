import React from 'react'
import { Link } from 'react-router-dom'
import { Section, Button } from '../components'

export const posts = [
  {
    slug: 'ai-workflow-automation-guide',
    title: 'The Complete Guide to AI Workflow Automation in 2025',
    excerpt: 'Everything you need to know about n8n, Make, Zapier, and AI agents to automate your business processes.',
    category: 'Automation',
    date: '2025-01-15',
    readTime: '12 min read',
    featured: true,
  },
  {
    slug: 'b2b-lead-generation-strategies',
    title: 'B2B Lead Generation: 7 Strategies That Actually Work',
    excerpt: 'Stop guessing. These data-driven approaches consistently fill pipelines for our clients.',
    category: 'Lead Generation',
    date: '2025-01-08',
    readTime: '8 min read',
  },
  {
    slug: 'nextjs-performance-optimization',
    title: 'Next.js Performance: Getting 100 Lighthouse Scores',
    excerpt: 'Real techniques we use to ship sub-1-second page loads on every project.',
    category: 'Web Development',
    date: '2025-01-02',
    readTime: '10 min read',
  },
  {
    slug: 'website-maintenance-checklist',
    title: 'The Ultimate Website Maintenance Checklist',
    excerpt: 'Monthly, quarterly, and annual tasks to keep your site secure, fast, and converting.',
    category: 'Maintenance',
    date: '2024-12-28',
    readTime: '6 min read',
  },
  {
    slug: 'n8n-vs-make-vs-zapier',
    title: 'n8n vs Make vs Zapier: Which Automation Tool Wins?',
    excerpt: 'Head-to-head comparison with real project examples and pricing breakdowns.',
    category: 'Automation',
    date: '2024-12-20',
    readTime: '15 min read',
  },
  {
    slug: 'cold-email-deliverability-2025',
    title: 'Cold Email Deliverability in 2025: The New Rules',
    excerpt: 'Google and Microsoft changed the game. Here\'s how we maintain 95%+ inbox placement.',
    category: 'Lead Generation',
    date: '2024-12-15',
    readTime: '9 min read',
  },
]

const categories = ['All', 'Automation', 'Lead Generation', 'Web Development', 'Maintenance', 'Case Studies']

export default function Blog() {
  const [filter, setFilter] = React.useState('All')
  const [email, setEmail] = React.useState('')
  const [subscribed, setSubscribed] = React.useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    const subject = encodeURIComponent('Newsletter signup')
    const body = encodeURIComponent(`Please add ${email.trim()} to the BuildFlow insights list.`)
    window.location.href = `mailto:agencybuildflowai@gmail.com?subject=${subject}&body=${body}`
    setSubscribed(true)
  }

  const filteredPosts = filter === 'All'
    ? posts
    : posts.filter(p => p.category === filter)

  return (
    <>
      <Section id="hero" className="bg-grid pt-32 pb-16">
        <div className="max-w-4xl mx-auto text-center reveal">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
            Insights & Expertise
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed">
            Deep dives on automation, lead generation, web development, and scaling
            digital operations. Written by practitioners, not content marketers.
          </p>
        </div>
      </Section>

      <Section id="blog" className="bg-white">
        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="mb-12 reveal flex flex-wrap gap-2 justify-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat
                    ? 'bg-brand-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-brand-50 hover:text-brand-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Post */}
          {filter === 'All' && posts.find(p => p.featured) && (
            <article key="featured" className="reveal mb-12 grid lg:grid-cols-2 gap-8 items-center p-8 rounded-2xl bg-brand-50 border border-brand-100">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-brand-100 to-brand-200" />
              <div>
                <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-brand-100 text-brand-700 mb-3">
                  {posts.find(p => p.featured).category}
                </span>
                <Link to={`/blog/${posts.find(p => p.featured).slug}`}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 hover:text-brand-600 transition-colors">
                    {posts.find(p => p.featured).title}
                  </h2>
                </Link>
                <p className="mt-3 text-gray-600">{posts.find(p => p.featured).excerpt}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span>{posts.find(p => p.featured).date}</span>
                  <span>•</span>
                  <span>{posts.find(p => p.featured).readTime}</span>
                </div>
                <Link to={`/blog/${posts.find(p => p.featured).slug}`} className="mt-4 inline-flex items-center gap-2 font-semibold text-brand-600 hover:text-brand-700">
                  Read Article
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </article>
          )}

          {/* Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.filter(p => !p.featured || filter !== 'All').map((post, i) => (
              <article key={post.slug} className="reveal group bg-white rounded-2xl border border-gray-100 hover:border-brand-200 hover:shadow-lg transition-all overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 relative">
                  <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded bg-white/90 text-gray-700 backdrop-blur">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                    <time>{post.date}</time>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  <Link to={`/blog/${post.slug}`}>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-gray-600 line-clamp-3">{post.excerpt}</p>
                  <Link to={`/blog/${post.slug}`} className="mt-4 inline-flex items-center gap-1 font-medium text-brand-600 hover:text-brand-700">
                    Read more
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12 reveal">
              <p className="text-gray-600">No posts found in this category.</p>
            </div>
          )}

        </div>
      </Section>

      <Section id="newsletter" className="relative overflow-hidden bg-surface-950 text-white">
        <div className="absolute inset-0 bg-mesh-dark" />
        <div className="relative mx-auto max-w-2xl text-center reveal">
          <h2 className="text-3xl font-bold sm:text-4xl">Get Insights Delivered</h2>
          <p className="mt-4 text-lg text-surface-300">No spam. Just our best thinking on automation and growth, once a month.</p>
          {subscribed ? (
            <p className="mt-8 text-brand-200">You're on the list. We'll write when there's something worth sending.</p>
          ) : (
            <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-brand-300"
              />
              <Button variant="primary" type="submit">Subscribe</Button>
            </form>
          )}
        </div>
      </Section>
    </>
  )
}