import Image from 'next/image'
import Link from 'next/link'
import { getPayloadClient, safeQuery } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function ProductsPage() {
  const payload = await getPayloadClient()
  const { docs: products } = await safeQuery(
    () => payload.find({ collection: 'products', sort: 'name', limit: 50, where: { status: { equals: 'published' } } }),
    { docs: [], totalDocs: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null, limit: 50 },
  )

  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">Products</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Powerful tools built for{' '}
                <span className="gray-color">modern businesses and developers.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="display-2">All products</h2>
          <div className="mt-[50px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px]">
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
        </div>
      </section>
    </>
  )
}
