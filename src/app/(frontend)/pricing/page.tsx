import { PricingCard } from '@/components/PricingCard'
import { FAQSection } from '@/components/FAQSection'

const packages = [
  {
    name: 'Starter',
    price: 19,
    description: 'Perfect for individuals and small teams getting started.',
    features: ['5 Projects', 'Basic Analytics', 'Email Support', '1GB Storage'],
    icon: '/images/icons8-analytics.svg',
  },
  {
    name: 'Professional',
    price: 49,
    description: 'For growing businesses that need more power and flexibility.',
    features: ['Unlimited Projects', 'Advanced Analytics', 'Priority Support', '10GB Storage', 'Team Collaboration'],
    icon: '/images/icons8-user.svg',
  },
  {
    name: 'Enterprise',
    price: 99,
    description: 'For large organizations requiring enterprise-grade features.',
    features: ['Everything in Pro', 'Custom Integrations', 'Dedicated Account Manager', 'Unlimited Storage', 'SLA Guarantee', 'Custom Branding'],
    icon: '/images/icons8-marketing-1.svg',
  },
]

export default function PricingPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">Our Prices</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Our flexible packages cater to businesses <span className="gray-color">of different sizes and needs.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[15px]">
            {packages.map((pkg) => (
              <PricingCard key={pkg.name} {...pkg} />
            ))}
          </div>

          <div className="mt-[150px]">
            <p className="subhead-center main">
              A comprehensive FAQ section <span className="gray-color">that provides quick and easy access.</span>
            </p>
            <div className="mt-[60px]">
              <FAQSection />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
