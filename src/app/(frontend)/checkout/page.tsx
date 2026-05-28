import Link from 'next/link'

export default function CheckoutPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">Checkout</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Complete your order <span className="gray-color">securely and quickly.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[60px]">
            {/* Order Summary */}
            <div>
              <h2 className="text-[24px] font-[600] mb-6">Order Summary</h2>
              <div className="bg-[#f5f5f7] rounded-[20px] p-[30px]">
                <div className="flex justify-between items-center pb-4 border-b border-black/10">
                  <div>
                    <p className="text-[16px] font-[600] text-black mb-1">Platform Analytics Pro</p>
                    <p className="text-[14px] text-[#777] mb-0">Monthly subscription</p>
                  </div>
                  <span className="text-[18px] font-[700]">$49.99</span>
                </div>
                <div className="flex justify-between items-center pt-4 pb-4 border-b border-black/10">
                  <span className="text-[15px] text-[#777]">Subtotal</span>
                  <span className="text-[16px] font-[600]">$49.99</span>
                </div>
                <div className="flex justify-between items-center pt-4 pb-4 border-b border-black/10">
                  <span className="text-[15px] text-[#777]">Tax</span>
                  <span className="text-[16px] font-[600]">$0.00</span>
                </div>
                <div className="flex justify-between items-center pt-4">
                  <span className="text-[18px] font-[700]">Total</span>
                  <span className="text-[22px] font-[700]">$49.99</span>
                </div>
              </div>
            </div>

            {/* Payment Form */}
            <div>
              <h2 className="text-[24px] font-[600] mb-6">Payment Details</h2>
              <form className="space-y-5">
                <div>
                  <label className="block text-[14px] font-[600] mb-2">Full Name *</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 border border-black/10 rounded-[12px] text-[16px] outline-none focus:border-black transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-[600] mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-black/10 rounded-[12px] text-[16px] outline-none focus:border-black transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-[600] mb-2">Card Number *</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-black/10 rounded-[12px] text-[16px] outline-none focus:border-black transition-colors"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[14px] font-[600] mb-2">Expiry Date *</label>
                    <input
                      type="text"
                      placeholder="MM / YY"
                      className="w-full px-4 py-3 border border-black/10 rounded-[12px] text-[16px] outline-none focus:border-black transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] font-[600] mb-2">CVC *</label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border border-black/10 rounded-[12px] text-[16px] outline-none focus:border-black transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Link href="/order-confirmation" className="button-dark w-full text-center justify-center">
                    Complete Order
                  </Link>
                </div>

                <p className="text-[13px] text-[#999] text-center mt-4">
                  Your payment is processed securely. By completing this purchase you agree to our terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
