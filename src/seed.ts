import { getPayload } from 'payload'
import config from './payload.config'

async function seed() {
  const payload = await getPayload({ config })

  console.log('Seeding database...')

  // Create admin user
  try {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@example.com',
        password: 'admin123',
        name: 'Admin',
        role: 'admin',
      },
    })
    console.log('Created admin user')
  } catch (e) {
    console.log('Admin user may already exist')
  }

  // Create Categories
  const categories = [
    { title: 'Analytics', slug: 'analytics', description: 'Data analytics and business intelligence tools.' },
    { title: 'Payments', slug: 'payments', description: 'Payment processing and financial transaction solutions.' },
    { title: 'Security', slug: 'security', description: 'Security, compliance, and data protection tools.' },
    { title: 'Development', slug: 'development', description: 'Developer tools, SDKs, and platform integrations.' },
    { title: 'Infrastructure', slug: 'infrastructure', description: 'Cloud hosting, deployment, and infrastructure management.' },
  ]

  const categoryIds: Record<string, string> = {}
  for (const cat of categories) {
    try {
      const created = await payload.create({ collection: 'categories', data: cat })
      categoryIds[cat.slug] = String(created.id)
      console.log(`Created category: ${cat.title}`)
    } catch (e) {
      console.log(`Category ${cat.title} may already exist`)
    }
  }

  // Create Products
  const products = [
    {
      name: 'Platform Analytics Pro',
      slug: 'analytics-pro',
      price: 4999,
      shortDescription: 'Advanced analytics dashboard with real-time insights and predictive modeling.',
      category: 'analytics',
      sku: 'PLT-ANA-001',
      inStock: true,
      status: 'published' as const,
    },
    {
      name: 'Payment Gateway Suite',
      slug: 'payment-gateway-suite',
      price: 7999,
      shortDescription: 'Secure, scalable payment processing for modern businesses.',
      category: 'payments',
      sku: 'PLT-PAY-001',
      inStock: true,
      status: 'published' as const,
    },
    {
      name: 'User Management Kit',
      slug: 'user-management-kit',
      price: 2999,
      shortDescription: 'Complete user authentication, roles, and permission management system.',
      category: 'development',
      sku: 'PLT-USR-001',
      inStock: true,
      status: 'published' as const,
    },
    {
      name: 'Mobile SDK',
      slug: 'mobile-sdk',
      price: 5999,
      shortDescription: 'Cross-platform mobile development toolkit for iOS and Android.',
      category: 'development',
      sku: 'PLT-MOB-001',
      inStock: true,
      status: 'published' as const,
    },
    {
      name: 'Cloud Infrastructure',
      slug: 'cloud-infrastructure',
      price: 9999,
      shortDescription: 'Enterprise-grade cloud hosting and deployment infrastructure.',
      category: 'infrastructure',
      sku: 'PLT-CLD-001',
      inStock: true,
      status: 'published' as const,
    },
    {
      name: 'Security Compliance Pack',
      slug: 'security-compliance-pack',
      price: 3499,
      shortDescription: 'SOC 2 and GDPR compliance tools with automated audit trails.',
      category: 'security',
      sku: 'PLT-SEC-001',
      inStock: true,
      status: 'published' as const,
    },
  ]

  for (const product of products) {
    try {
      await payload.create({
        collection: 'products',
        data: {
          name: product.name,
          slug: product.slug,
          price: product.price,
          shortDescription: product.shortDescription,
          category: categoryIds[product.category] || undefined,
          sku: product.sku,
          inStock: product.inStock,
          status: product.status,
          description: {
            root: {
              type: 'root',
              children: [{ type: 'paragraph', children: [{ type: 'text', text: product.shortDescription }] }],
            },
          },
        },
      })
      console.log(`Created product: ${product.name}`)
    } catch (e) {
      console.log(`Product ${product.name} may already exist`)
    }
  }

  // Create Blog Posts
  const posts = [
    { title: 'The Future of Fintech: Trends to Watch in 2026', slug: 'future-of-fintech', excerpt: 'The fintech industry continues to evolve at a rapid pace, driven by technological innovation and changing consumer expectations.', date: '2026-05-20' },
    { title: 'Building a Startup: Lessons from the Trenches', slug: 'building-a-startup', excerpt: 'Every startup journey is unique, but the lessons learned along the way are surprisingly universal.', date: '2026-05-15' },
    { title: 'User Experience Design Best Practices', slug: 'ux-design-best-practices', excerpt: 'Great UX is invisible. Here are the principles that separate good products from great ones.', date: '2026-05-10' },
    { title: 'How AI is Transforming Financial Services', slug: 'ai-financial-services', excerpt: 'From fraud detection to personalized banking, AI is reshaping how financial institutions serve their customers.', date: '2026-04-28' },
    { title: 'The Rise of Digital Banking', slug: 'rise-of-digital-banking', excerpt: 'Traditional banks are racing to digitize while neobanks continue to gain market share.', date: '2026-04-20' },
    { title: 'Scaling Your Business: A Practical Guide', slug: 'scaling-your-business', excerpt: 'Scaling is not just about growth -- it is about sustainable growth that does not break what already works.', date: '2026-04-12' },
  ]

  for (const post of posts) {
    try {
      await payload.create({
        collection: 'posts',
        data: {
          title: post.title,
          slug: post.slug,
          excerpt: post.excerpt,
          publishDate: post.date,
          content: {
            root: {
              type: 'root',
              children: [{ type: 'paragraph', children: [{ type: 'text', text: post.excerpt }] }],
            },
          },
          status: 'published',
        },
      })
      console.log(`Created post: ${post.title}`)
    } catch (e) {
      console.log(`Post ${post.title} may already exist`)
    }
  }

  // Seed Site Settings
  try {
    await payload.updateGlobal({
      slug: 'site-settings',
      data: {
        siteName: 'Platform',
        siteDescription: 'Innovative finance app for the future. Simplifying transactions for a smarter tomorrow.',
        contactEmail: 'hello@platform.com',
        socialLinks: [
          { platform: 'twitter', url: 'https://x.com' },
          { platform: 'instagram', url: 'https://instagram.com' },
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'dribbble', url: 'https://dribbble.com' },
        ],
      },
    })
    console.log('Updated site settings')
  } catch (e) {
    console.log('Failed to update site settings')
  }

  // Seed Navigation
  try {
    await payload.updateGlobal({
      slug: 'navigation',
      data: {
        navItems: [
          { label: 'Home', number: '01', link: { type: 'external', url: '/' } },
          { label: 'About', number: '02', link: { type: 'external', url: '/about' } },
          { label: 'News', number: '03', link: { type: 'external', url: '/news' } },
          { label: 'Contact', number: '04', link: { type: 'external', url: '/contact' } },
        ],
      },
    })
    console.log('Updated navigation')
  } catch (e) {
    console.log('Failed to update navigation')
  }

  // Seed Footer
  try {
    await payload.updateGlobal({
      slug: 'footer',
      data: {
        description: 'Platform simplifies financial transactions for a smarter tomorrow. Join thousands of businesses already using our tools.',
        navigationLinks: [
          { label: 'Home', url: '/' },
          { label: 'About Us', url: '/about' },
          { label: 'Pricing', url: '/pricing' },
          { label: 'Products', url: '/products' },
          { label: 'News', url: '/news' },
          { label: 'Contact', url: '/contact' },
        ],
        socialLinks: [
          { platform: 'twitter', url: 'https://x.com' },
          { platform: 'instagram', url: 'https://instagram.com' },
          { platform: 'linkedin', url: 'https://linkedin.com' },
          { platform: 'dribbble', url: 'https://dribbble.com' },
        ],
      },
    })
    console.log('Updated footer')
  } catch (e) {
    console.log('Failed to update footer')
  }

  console.log('Seeding complete!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
