import Link from 'next/link'

export default function OrderConfirmationPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <div className="w-[80px] h-[80px] rounded-full bg-[#3fff00]/20 flex items-center justify-center mb-6">
              <span className="text-[36px]">✓</span>
            </div>
            <h1 className="display-1 text-center">Order Confirmed</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Thank you for your purchase. <span className="gray-color">Your order has been received.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="max-w-[600px] mx-auto">
            {/* Order Details */}
            <div className="bg-[#f5f5f7] rounded-[20px] p-[30px] mb-8">
              <h2 className="text-[20px] font-[600] mb-4">Order Details</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-[15px]">
                  <span className="text-[#777]">Order Number</span>
                  <span className="font-[600]">#PLT-2026-001</span>
                </div>
                <div className="flex justify-between text-[15px]">
                  <span className="text-[#777]">Date</span>
                  <span className="font-[600]">{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex justify-between text-[15px]">
                  <span className="text-[#777]">Product</span>
                  <span className="font-[600]">Platform Analytics Pro</span>
                </div>
                <div className="flex justify-between text-[15px] pt-3 border-t border-black/10">
                  <span className="font-[600]">Total</span>
                  <span className="text-[18px] font-[700]">$49.99</span>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-[#f5f5f7] rounded-[20px] p-[30px] mb-8">
              <h2 className="text-[20px] font-[600] mb-4">What happens next?</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-[32px] h-[32px] rounded-full bg-black text-white flex items-center justify-center text-[14px] font-[600] shrink-0">
                    1
                  </div>
                  <div>
                    <p className="text-[15px] font-[600] text-black mb-1">Confirmation email sent</p>
                    <p className="text-[14px] text-[#777] mb-0">Check your inbox for order details and receipt.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-[32px] h-[32px] rounded-full bg-black text-white flex items-center justify-center text-[14px] font-[600] shrink-0">
                    2
                  </div>
                  <div>
                    <p className="text-[15px] font-[600] text-black mb-1">Account setup</p>
                    <p className="text-[14px] text-[#777] mb-0">Your account is being provisioned. You will receive access credentials shortly.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-[32px] h-[32px] rounded-full bg-black text-white flex items-center justify-center text-[14px] font-[600] shrink-0">
                    3
                  </div>
                  <div>
                    <p className="text-[15px] font-[600] text-black mb-1">Get started</p>
                    <p className="text-[14px] text-[#777] mb-0">Log in to your dashboard and start exploring Platform features.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/" className="button-dark text-center">
                Back to Home
              </Link>
              <Link href="/products" className="button-line text-center">
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
