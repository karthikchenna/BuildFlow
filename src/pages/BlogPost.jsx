import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { Section, Button } from '../components'
import { posts } from './Blog'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <Section className="pt-32">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-display text-4xl font-bold text-surface-950">Article not found</h1>
          <p className="mt-4 text-surface-600">That piece isn't on the site yet.</p>
          <Link to="/blog" className="mt-8 inline-block">
            <Button variant="primary">Back to insights</Button>
          </Link>
        </div>
      </Section>
    )
  }

  const related = posts.filter((item) => item.slug !== post.slug && item.category === post.category).slice(0, 2)

  return (
    <>
      <Section id="article" className="bg-grid pt-32 pb-12">
        <article className="mx-auto max-w-3xl">
          <Link to="/blog" className="text-sm font-semibold text-brand-700 hover:text-brand-900">
            ← All insights
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-surface-500">
            <span className="rounded-full bg-brand-100 px-3 py-1 font-medium text-brand-800">{post.category}</span>
            <time>{post.date}</time>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-surface-950 sm:text-5xl">
            <span className="text-gold">{post.title}</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-surface-600">{post.excerpt}</p>
        </article>
      </Section>

      <Section id="article-body" className="bg-white pt-0">
        <div className="mx-auto max-w-3xl space-y-5 text-base leading-relaxed text-surface-700">
          <p>
            BuildFlow treats {post.category.toLowerCase()} as infrastructure. The teams that get results
            pick one painful workflow, measure it, and only then add tools. This note is the version of
            that advice we use with clients.
          </p>
          <p>
            Start with the outcome you can count: hours returned, meetings booked, or pages that load
            fast enough to convert. From there, choose the smallest system that produces that number
            every week. Fancy stacks come after the loop is reliable.
          </p>
          <p>
            {post.excerpt} If you want the same approach mapped onto your stack, tell us where the work
            currently stalls and we will outline the first build.
          </p>
          <div className="rounded-2xl border border-brand-100 bg-gold-soft p-6">
            <h2 className="font-display text-2xl font-bold text-surface-950">Put this to work</h2>
            <p className="mt-2 text-surface-600">
              A short discovery call is enough to see whether this is the right next project.
            </p>
            <Link to="/contact" className="mt-4 inline-block">
              <Button variant="primary">Book a discovery call</Button>
            </Link>
          </div>
          {related.length > 0 && (
            <div className="pt-6">
              <h2 className="font-display text-2xl font-bold text-surface-950">Related</h2>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/blog/${item.slug}`} className="font-semibold text-brand-700 hover:text-brand-900">
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>
    </>
  )
}
