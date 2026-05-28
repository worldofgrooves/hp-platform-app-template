import { BlogCard } from '@/components/BlogCard'

const posts = [
  { title: 'The Future of Fintech: Trends to Watch in 2026', slug: 'future-of-fintech', date: 'May 20, 2026', image: '/images/blog-3.jpg' },
  { title: 'Building a Startup: Lessons from the Trenches', slug: 'building-a-startup', date: 'May 15, 2026', image: '/images/blog-3.jpg' },
  { title: 'User Experience Design Best Practices', slug: 'ux-design-best-practices', date: 'May 10, 2026', image: '/images/blog-3.jpg' },
  { title: 'How AI is Transforming Financial Services', slug: 'ai-financial-services', date: 'April 28, 2026', image: '/images/blog-3.jpg' },
  { title: 'The Rise of Digital Banking', slug: 'rise-of-digital-banking', date: 'April 20, 2026', image: '/images/blog-3.jpg' },
  { title: 'Scaling Your Business: A Practical Guide', slug: 'scaling-your-business', date: 'April 12, 2026', image: '/images/blog-3.jpg' },
]

export default function NewsPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">News</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Catch up on all our latest <span className="gray-color">musings and thoughts below.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="display-2">All articles</h2>
          <div className="mt-[50px] blog-grid">
            {posts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
