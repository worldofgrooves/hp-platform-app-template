import Image from 'next/image'
import Link from 'next/link'

const products = [
  {
    name: 'Platform Analytics Pro',
    slug: 'analytics-pro',
    price: 4999,
    image: '/images/blog-3.jpg',
    shortDescription: 'Advanced analytics dashboard with real-time insights and predictive modeling.',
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
    shortDescription: 'Complete user authentication, roles, and permission management system.',
  },
  {
    name: 'Mobile SDK',
    slug: 'mobile-sdk',
    price: 5999,
    image: '/images/blog-3.jpg',
    shortDescription: 'Cross-platform mobile development toolkit for iOS and Android.',
  },
  {
    name: 'Cloud Infrastructure',
    slug: 'cloud-infrastructure',
    price: 9999,
    image: '/images/blog-3.jpg',
    shortDescription: 'Enterprise-grade cloud hosting and deployment infrastructure.',
  },
  {
    name: 'Security Compliance Pack',
    slug: 'security-compliance-pack',
    price: 3499,
    image: '/images/blog-3.jpg',
    shortDescription: 'SOC 2 and GDPR compliance tools with automated audit trails.',
  },
]

export default function ProductsPage() {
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
            {products.map((product) => (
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
        </div>
      </section>
    </>
  )
}
