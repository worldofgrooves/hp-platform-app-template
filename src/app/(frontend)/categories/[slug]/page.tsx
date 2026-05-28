import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'

export const dynamic = 'force-dynamic'

interface Props {
  params: Promise<{ slug: string }>
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayloadClient()

  // Find the category
  const { docs: categories } = await payload.find({
    collection: 'categories',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const category = categories[0]
  if (!category) notFound()

  // Find products in this category
  const { docs: products } = await payload.find({
    collection: 'products',
    where: {
      category: { equals: category.id },
      status: { equals: 'published' },
    },
    sort: 'name',
    limit: 50,
    depth: 2,
  })

  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">{category.title}</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                {category.description || `Browse all ${category.title} products.`}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="flex items-center gap-2 mb-[50px] text-[14px] text-[#777]">
            <Link href="/products" className="hover:text-black transition-colors">
              Products
            </Link>
            <span>/</span>
            <span className="text-black font-[500]">{category.title}</span>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px]">
              {products.map((product) => {
                const imageUrl =
                  product.images && product.images.length > 0 && typeof product.images[0].image === 'object' && product.images[0].image?.url
                    ? product.images[0].image.url
                    : '/images/blog-3.jpg'
                return (
                  <Link
                    key={product.slug}
                    href={`/products/${product.slug}`}
                    className="group block bg-[#f5f5f7] rounded-[20px] overflow-hidden transition-all hover:shadow-lg"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <Image
                        src={imageUrl}
                        alt={product.name}
                        width={600}
                        height={450}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-[30px]">
                      <h3 className="text-[20px] font-[600] leading-[1.3] mb-2">{product.name}</h3>
                      <p className="text-[15px] text-[#777] leading-[1.6] mb-4">
                        {product.shortDescription || ''}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[22px] font-[700]">
                          ${(product.price / 100).toFixed(2)}
                        </span>
                        <span className="button-line text-[14px]">View Details</span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          ) : (
            <p className="text-center text-[#777] text-[18px]">No products found in this category.</p>
          )}

          <div className="mt-[80px] text-center">
            <Link href="/products" className="button-line">
              View all products
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
