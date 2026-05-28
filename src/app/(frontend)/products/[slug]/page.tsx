import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { RichText } from '@payloadcms/richtext-lexical/react'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayloadClient()

  const { docs } = await payload.find({
    collection: 'products',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 2,
  })

  const product = docs[0]
  if (!product) notFound()

  const imageUrl =
    product.images && product.images.length > 0 && typeof product.images[0].image === 'object' && product.images[0].image?.url
      ? product.images[0].image.url
      : '/images/blog-3.jpg'

  const categoryName =
    typeof product.category === 'object' && product.category?.title
      ? product.category.title
      : 'Product'

  const priceDisplay = `$${(product.price / 100).toFixed(2)}`

  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">{product.name}</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                {product.shortDescription || ''}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-start">
            {/* Product Image */}
            <div className="rounded-[20px] overflow-hidden bg-[#f5f5f7]">
              <Image
                src={imageUrl}
                alt={product.name}
                width={800}
                height={600}
                className="w-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div>
              <div className="inline-block px-4 py-1.5 bg-[#3fff00]/10 text-[#222] text-[13px] font-[600] rounded-full mb-4">
                {categoryName}
              </div>
              <h2 className="text-[36px] font-[600] leading-[1.2] mb-4">{product.name}</h2>
              <p className="text-[18px] text-[#777] leading-[1.7] mb-6">
                {product.shortDescription || ''}
              </p>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-[42px] font-[700]">{priceDisplay}</span>
                <span className="text-[18px] text-[#777]">/ month</span>
              </div>

              {product.inStock ? (
                <Link href="/checkout" className="button-dark w-full text-center justify-center">
                  Get Started
                </Link>
              ) : (
                <div className="button-dark w-full text-center justify-center opacity-50 cursor-not-allowed">
                  Out of Stock
                </div>
              )}
            </div>
          </div>

          {/* Product Description */}
          {product.description && (
            <div className="mt-[120px] max-w-[60%] mx-auto">
              <h2 className="text-[28px] font-[500] mb-6">Overview</h2>
              <div className="text-[18px] leading-[1.8] text-[#777]">
                <RichText data={product.description} />
              </div>
            </div>
          )}

          {/* Back Link */}
          <div className="mt-[80px] text-center">
            <Link href="/products" className="button-line">
              Back to all products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
