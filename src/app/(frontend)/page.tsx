import Image from 'next/image'
import Link from 'next/link'
import { FeatureCard } from '@/components/FeatureCard'
import { BlogCard } from '@/components/BlogCard'
import { StatsSection } from '@/components/StatsSection'
import { VideoLightbox } from '@/components/VideoLightbox'
import { getPayloadClient, safeQuery } from '@/lib/payload'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const payload = await getPayloadClient()
  const { docs: posts } = await safeQuery(
    () => payload.find({ collection: 'posts', sort: '-publishDate', limit: 3, where: { status: { equals: 'published' } } }),
    { docs: [], totalDocs: 0, totalPages: 0, page: 1, pagingCounter: 1, hasPrevPage: false, hasNextPage: false, prevPage: null, nextPage: null, limit: 3 },
  )

  return (
    <>
      {/* Hero */}
      <section className="hero" style={{ paddingTop: 100 }}>
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[40px] items-center">
            <div>
              <h1 className="display-1">
                Innovative finance app <span className="gray-color">for the future.</span>
              </h1>
              <div className="mt-[30px]">
                <p className="subhead-center left text-[25px]">
                  Begin your startup&apos;s growth with the Platform template.
                </p>
              </div>
              <div className="mt-[50px]">
                <Link href="/contact" className="button-dark">
                  Get Started
                </Link>
              </div>
              <div className="mt-[50px]">
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {['team-1', 'team-3', 'team-2_1', 'team-2'].map((img) => (
                      <Image
                        key={img}
                        src={`/images/${img}.jpg`}
                        alt="User"
                        width={44}
                        height={44}
                        className="w-[44px] h-[44px] rounded-full border-2 border-white object-cover"
                      />
                    ))}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Image src="/images/stars.svg" alt="5 stars" width={116} height={20} />
                      <span className="text-[16px] font-semibold">5.0</span>
                    </div>
                    <p className="text-[14px] text-[#777] font-[500] mt-1 mb-0">from 1.3M+ reviews</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="mockup-circle">
                <div className="circle-first" />
                <Image
                  src="/images/device.png"
                  alt="App"
                  width={300}
                  height={600}
                  className="absolute max-w-[300px]"
                  style={{ transform: 'rotate(6deg)' }}
                />
              </div>
            </div>
          </div>

          {/* Logo Strip */}
          <div className="mt-[80px]">
            <div className="flex flex-col md:flex-row items-center gap-[28px]">
              <div className="text-[19px] font-semibold whitespace-nowrap">As featured on:</div>
              <div className="logo-strip flex-1 flex-wrap">
                {['file-19', 'file-20', 'file-22', 'file-21', 'file-18'].map((f) => (
                  <Image key={f} src={`/images/${f}.svg`} alt="" width={140} height={30} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container">
          <p className="subhead-center main">
            Packed with diverse features, our app simplifies daily{' '}
            <span className="gray-color">management and enhances efficiency.</span>
          </p>
          <div className="mt-[60px] grid grid-cols-1 md:grid-cols-3 gap-[40px]">
            <FeatureCard
              icon="/images/icons8-analytics.svg"
              title="Active User Analytics"
              description="Track and analyze user behavior in real-time to make data-driven decisions for your business."
            />
            <FeatureCard
              icon="/images/icons8-user.svg"
              title="User Experience"
              description="Designed with users in mind, our platform delivers an intuitive and seamless experience."
              variant="second"
            />
            <FeatureCard
              icon="/images/icons8-marketing-1.svg"
              title="Digital Marketing"
              description="Amplify your reach with integrated marketing tools that drive engagement and growth."
              variant="third"
            />
          </div>

          {/* Payment Section */}
          <div className="mt-[200px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
              <div className="flex justify-center">
                <div className="mockup-circle">
                  <div className="circle-first color" />
                  <Image
                    src="/images/device-2.png"
                    alt="Payment"
                    width={300}
                    height={600}
                    className="absolute max-w-[300px]"
                    style={{ transform: 'rotate(-6deg)' }}
                  />
                </div>
              </div>
              <div>
                <h2 className="display-2">
                  Simple and convenient <span className="gray-color">payment transactions.</span>
                </h2>
                <div className="mt-[25px]">
                  <p>Streamlined payment processing for modern businesses.</p>
                </div>
                <div className="mt-[30px]">
                  <p className="subhead-center left text-[24px]">Carefully designed</p>
                </div>
                <div className="mt-[25px]">
                  <p>
                    Every detail is thoughtfully crafted to ensure a smooth and efficient payment experience for your
                    customers.
                  </p>
                </div>
                <div className="mt-[30px]">
                  <p className="subhead-center left text-[24px]">Seamless sync</p>
                </div>
                <div className="mt-[25px]">
                  <p>All your transactions sync across devices instantly.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Download / Create Account */}
          <div className="mt-[150px]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] max-w-[90%] mx-auto">
              <div>
                <h4 className="text-[24px] font-semibold m-0">Download app</h4>
                <p className="subhead-center left mt-3">
                  Download now to experience the power of our intuitive app and{' '}
                  <span className="gray-color">start achieving your goals.</span>
                </p>
                <div className="flex gap-3 mt-4">
                  {[
                    { icon: '/images/icons8-android.svg', label: 'Android' },
                    { icon: '/images/icons8-apple-logo.svg', label: 'iOS' },
                    { icon: '/images/icons8-windows.svg', label: 'Windows' },
                  ].map((app) => (
                    <a key={app.label} href="#" className="social-icon">
                      <Image src={app.icon} alt={app.label} width={20} height={20} />
                    </a>
                  ))}
                </div>
                <p className="text-[14px] text-[#777] mt-3">Download App either for Windows, Mac or Android</p>
              </div>
              <div>
                <h4 className="text-[24px] font-semibold m-0">Create account</h4>
                <p className="subhead-center left mt-3">
                  Get started with a free App account,{' '}
                  <span className="gray-color">compatible with all your devices.</span>
                </p>
                <div className="mt-4">
                  <Link href="/pricing" className="button-line">
                    Get Started
                    <Image src="/images/next.svg" alt="" width={16} height={16} />
                  </Link>
                </div>
                <p className="text-[14px] text-[#777] mt-3">14 days free trial</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Section */}
      <section
        className="relative min-h-[60vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/photo-1.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-transparent to-white/90" />
      </section>

      {/* Video + Trust Section */}
      <section className="section">
        <div className="container">
          <div className="text-center">
            <VideoLightbox videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ" />
            <h2 className="display-2">See how Platform works.</h2>
            <p className="subhead-center mt-2">
              Watch the two-minute <span className="gray-color">video to learn how.</span>
            </p>
            <div className="mt-[40px] flex justify-center">
              <Link href="/pricing" className="button-dark">
                View Pricing
              </Link>
            </div>
          </div>

          {/* Testimonial */}
          <div className="mt-[150px]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center">
              <div>
                <h2 className="display-2">
                  A trusted choice for millions in our <span className="gray-color">growing community.</span>
                </h2>
                <div className="mt-[30px] bg-[#fafafa] rounded-[20px] p-[30px]">
                  <p className="text-[22px] font-[500] text-black leading-[1.4]">
                    &quot;Their innovative strategies and personalized attention to detail skyrocketed our brand&apos;s
                    reach.&quot;
                  </p>
                  <div className="mt-[30px] flex items-center gap-3">
                    <Image
                      src="/images/team-2_1.jpg"
                      alt="Samantha K."
                      width={44}
                      height={44}
                      className="w-[44px] h-[44px] rounded-full object-cover"
                    />
                    <div>
                      <p className="text-[16px] font-semibold text-black m-0">Samantha K.</p>
                      <p className="text-[14px] text-[#777] m-0">BloomTech Solutions</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="mockup-circle">
                  <div className="circle-first color second" />
                  <Image
                    src="/images/device-3.png"
                    alt="App"
                    width={300}
                    height={600}
                    className="absolute max-w-[300px]"
                    style={{ transform: 'rotate(6deg)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-[150px]">
            <p className="subhead-center">
              Our achievements are widespread <span className="gray-color">across different fields.</span>
            </p>
            <div className="mt-[50px]">
              <StatsSection />
            </div>
          </div>

          {/* Latest Articles -- CMS-driven */}
          <div className="mt-[150px]">
            <h2 className="display-2">Latest articles</h2>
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
        </div>
      </section>
    </>
  )
}
