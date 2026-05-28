import Image from 'next/image'
import Link from 'next/link'

export default function ProductDetailPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">Platform Analytics Pro</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Advanced analytics dashboard with{' '}
                <span className="gray-color">real-time insights and predictive modeling.</span>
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
                src="/images/blog-3.jpg"
                alt="Platform Analytics Pro"
                width={800}
                height={600}
                className="w-full object-cover"
              />
            </div>

            {/* Product Details */}
            <div>
              <div className="inline-block px-4 py-1.5 bg-[#3fff00]/10 text-[#222] text-[13px] font-[600] rounded-full mb-4">
                Analytics
              </div>
              <h2 className="text-[36px] font-[600] leading-[1.2] mb-4">Platform Analytics Pro</h2>
              <p className="text-[18px] text-[#777] leading-[1.7] mb-6">
                Advanced analytics dashboard with real-time insights and predictive modeling.
                Designed for teams that need deep visibility into their data without complexity.
              </p>

              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-[42px] font-[700]">$49</span>
                <span className="text-[18px] text-[#777]">/ month</span>
              </div>

              <div className="mb-8">
                <h3 className="text-[16px] font-[600] mb-4">What&apos;s included:</h3>
                <ul className="space-y-3">
                  {[
                    'Real-time analytics dashboard',
                    'Predictive modeling engine',
                    'Custom report builder',
                    'API access and webhooks',
                    'Team collaboration tools',
                    'Priority support',
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-[15px]">
                      <span className="w-[20px] h-[20px] rounded-full bg-[#3fff00] flex items-center justify-center text-[11px] font-bold shrink-0">
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="button-dark w-full text-center justify-center">
                Get Started
              </button>
            </div>
          </div>

          {/* Product Details Sections */}
          <div className="mt-[120px] max-w-[60%] mx-auto">
            <h2 className="text-[28px] font-[500] mb-6">Overview</h2>
            <p className="text-[18px] leading-[1.8] text-[#777] mb-10">
              Platform Analytics Pro gives your team the tools to understand what&apos;s happening
              in your business right now and what&apos;s likely to happen next. Built on a modern
              data stack, it connects to your existing tools and surfaces actionable insights
              without requiring a data science team.
            </p>

            <h2 className="text-[28px] font-[500] mb-6">Key Features</h2>
            <p className="text-[18px] leading-[1.8] text-[#777] mb-10">
              From cohort analysis to revenue forecasting, every feature is designed for
              decision-makers who need clarity, not complexity. The dashboard is fully
              customizable, and our API lets you pipe data into any workflow.
            </p>

            <blockquote className="border-l-2 border-[#3fff00] pl-[25px] my-10 text-[36px] font-[500] leading-[38px] text-black">
              &ldquo;Analytics Pro transformed how we make decisions. The predictive models alone
              paid for the subscription in the first month.&rdquo;
            </blockquote>
          </div>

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
