import Image from 'next/image'

export default function BlogPostPage() {
  return (
    <>
      <section
        className="relative min-h-[70vh] flex items-center justify-center"
        style={{ backgroundImage: "url('/images/blog-3.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div className="container relative z-10 text-center">
          <h1 className="text-white text-[50px] md:text-[70px] font-[600] leading-[1.1] max-w-[80%] mx-auto">
            The Future of Fintech: Trends to Watch
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="max-w-[60%] mx-auto">
            <article>
              <p className="text-[18px] leading-[1.8] text-[#777]">
                The fintech industry continues to evolve at a rapid pace, driven by technological innovation and changing
                consumer expectations. In this article, we explore the key trends shaping the future of financial
                technology.
              </p>

              <h2 className="text-[28px] font-[500] mt-10 mb-4">The Rise of Embedded Finance</h2>
              <p className="text-[18px] leading-[1.8] text-[#777]">
                Embedded finance is transforming how businesses integrate financial services into their existing
                platforms. From buy-now-pay-later options to in-app insurance, the boundaries between financial and
                non-financial companies are blurring.
              </p>

              <h2 className="text-[28px] font-[500] mt-10 mb-4">AI-Powered Personalization</h2>
              <p className="text-[18px] leading-[1.8] text-[#777]">
                Artificial intelligence is enabling hyper-personalized financial experiences. From smart investment
                recommendations to predictive fraud detection, AI is making financial services more intelligent and
                responsive to individual needs.
              </p>

              <blockquote className="border-l-2 border-[#3fff00] pl-[25px] my-10 text-[36px] font-[500] leading-[38px] text-black">
                &ldquo;The future of finance is not just digital -- it is intelligent, personalized, and seamlessly
                integrated into our daily lives.&rdquo;
              </blockquote>

              <h2 className="text-[28px] font-[500] mt-10 mb-4">Sustainable Finance</h2>
              <p className="text-[18px] leading-[1.8] text-[#777]">
                Environmental, social, and governance (ESG) considerations are becoming central to financial
                decision-making. Green fintech solutions are emerging to help both consumers and institutions align their
                finances with their values.
              </p>

              <h2 className="text-[28px] font-[500] mt-10 mb-4">Open Banking Revolution</h2>
              <p className="text-[18px] leading-[1.8] text-[#777]">
                Open banking APIs are creating a more competitive and innovative financial ecosystem. By giving
                consumers control over their financial data, open banking is fostering a new wave of fintech startups
                and services.
              </p>
            </article>

            {/* Author */}
            <div className="mt-12 pt-8 border-t border-black/10 flex items-center gap-4">
              <Image
                src="/images/team-1.jpg"
                alt="Author"
                width={60}
                height={60}
                className="rounded-full object-cover w-[60px] h-[60px]"
              />
              <div>
                <p className="text-[15px] font-semibold text-black mb-1">Platform Editorial</p>
                <p className="text-[14px] text-[#777] mb-0">Insights and analysis from the Platform team.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
