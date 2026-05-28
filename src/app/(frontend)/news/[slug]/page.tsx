import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { RichText } from '@payloadcms/richtext-lexical/react'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const post = docs[0]
  if (!post) notFound()

  const imageUrl =
    typeof post.featuredImage === 'object' && post.featuredImage?.url
      ? post.featuredImage.url
      : '/images/blog-3.jpg'

  const authorName =
    typeof post.author === 'object' && post.author?.name
      ? post.author.name
      : 'Platform Editorial'

  return (
    <>
      <section
        className="relative min-h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: `url('${imageUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="container relative z-10 text-center">
          <h1 className="text-white text-[50px] md:text-[70px] font-[600] leading-[1.1] max-w-[80%] mx-auto">
            {post.title}
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="max-w-[60%] mx-auto">
            {post.excerpt && (
              <p className="text-[18px] leading-[1.8] text-[#777] mb-8">{post.excerpt}</p>
            )}

            {post.content && (
              <article className="prose prose-lg max-w-none">
                <RichText data={post.content} />
              </article>
            )}

            {/* Author */}
            <div className="mt-12 pt-8 border-t border-black/10 flex items-center gap-4">
              <Image
                src="/images/team-1.jpg"
                alt={authorName}
                width={60}
                height={60}
                className="rounded-full object-cover w-[60px] h-[60px]"
              />
              <div>
                <p className="text-[15px] font-semibold text-black mb-1">{authorName}</p>
                <p className="text-[14px] text-[#777] mb-0">
                  {post.publishDate
                    ? new Date(post.publishDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
                    : ''}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
