import Link from 'next/link'
import Image from 'next/image'

export function Footer() {
  return (
    <>
      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <h2 className="display-2 max-w-[600px]">
              Allied with more than 100+ businesses and <span className="gray-color">startups worldwide.</span>
            </h2>
            <Link href="/contact" className="button-dark">
              Get started - it&apos;s free
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-main">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-[80px] md:gap-[150px]">
            <div>
              <Link href="/">
                <Image src="/images/logo.png" alt="Platform" width={110} height={37} className="mb-5" />
              </Link>
              <p className="subhead-center left text-[24px]" style={{ fontWeight: 600 }}>
                Platform offers a stylish, contemporary template created for{' '}
                <span className="gray-color">app developers and entrepreneurs.</span>
              </p>
              <div className="mt-6">
                <div className="footer-title">Sign up for our newsletter</div>
                <form className="flex" action="#">
                  <input type="email" placeholder="Enter your email..." className="text-field-gray flex-1" />
                  <div className="bg-[rgba(129,129,139,0.06)] flex items-center rounded-r-[10px]">
                    <button
                      type="submit"
                      className="w-[55px] h-[55px] bg-white rounded-[7px] m-[7px] flex items-center justify-center hover:opacity-80 transition-opacity"
                    >
                      <svg className="w-[13px] h-[13px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="footer-title">Navigation</div>
                {[
                  { label: 'Home', href: '/' },
                  { label: 'About', href: '/about' },
                  { label: 'Packages', href: '/pricing' },
                ].map((link) => (
                  <Link key={link.href} href={link.href} className="footer-link-main">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div>
                <div className="footer-title">Download app</div>
                <div className="flex gap-3">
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
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between mt-12 pt-4 gap-4">
            <p className="copyright">
              Made by{' '}
              <a href="https://madebyplume.com" target="_blank" rel="noopener noreferrer" className="hover:underline">
                Plume
              </a>
            </p>
            <div className="flex gap-[5px]">
              {['X', 'In', 'Dr', 'Li'].map((s) => (
                <a key={s} href="#" className="social-icon sm">
                  <span className="text-[11px] font-bold text-black/40">{s}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
