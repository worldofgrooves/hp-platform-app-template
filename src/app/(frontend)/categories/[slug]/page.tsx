import Image from 'next/image'
import Link from 'next/link'

const categoryProducts = [
  {
    name: 'Platform Analytics Pro',
    slug: 'analytics-pro',
    price: 4999,
    image: '/images/blog-3.jpg',
    shortDescription: 'Advanced analytics dashboard with real-time insights.',
  },
  {
    name: 'Payment Gateway Suite',
    slug: 'payment-gateway-suite',
    price: 7999,
    image: '/images/blog-3.jpg',
    shortDescription: 'Secure, scalable payment processing for modern businesses.',
  },
  {
    name: 'User Management Kit',
    slug: 'user-management-kit',
    price: 2999,
    image: '/images/blog-3.jpg',
    shortDescription: 'Complete user authentication and permission management.',
  },
]

export default function CategoryPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">Analytics Tools</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Powerful analytics solutions to{' '}
                <span className="gray-color">drive data-informed decisions.</span>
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
            <span className="text-black font-[500]">Analytics Tools</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[15px]">
            {categoryProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group block bg-[#f5f5f7] rounded-[20px] overflow-hidden transition-all hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={600}
                    height={450}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-[30px]">
                  <h3 className="text-[20px] font-[600] leading-[1.3] mb-2">{product.name}</h3>
                  <p className="text-[15px] text-[#777] leading-[1.6] mb-4">
                    {product.shortDescription}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[22px] font-[700]">
                      ${(product.price / 100).toFixed(0)}
                    </span>
                    <span className="button-line text-[14px]">View Details</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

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
