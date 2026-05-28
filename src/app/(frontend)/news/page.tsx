import { getPayloadClient, safeQuery } from '@/lib/payload'
import { BlogCard } from '@/components/BlogCard'

export const dynamic = 'force-dynamic'

export default async function NewsPage() {
  const payload = await getPayloadClient()
  const { docs: posts } = await safeQuery(
    () => payload.find({ collection: 'posts', sort: '-publishDate', limit: 20, where: { status: { equals: 'published' } } }),
    { docs: [], totalDocs: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null, limit: 20 },
  )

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
              <BlogCard
                key={post.slug}
                title={post.title}
                slug={post.slug}
                date={post.publishDate ? new Date(post.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : ''}
                image={typeof post.featuredImage === 'object' && post.featuredImage?.url ? post.featuredImage.url : '/images/blog-3.jpg'}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
