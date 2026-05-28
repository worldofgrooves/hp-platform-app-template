'use client'

import { FAQSection } from '@/components/FAQSection'

export default function ContactPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">Contact</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Connect with us through our contact page and{' '}
                <span className="gray-color">let us know how we can assist you.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="form-block">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="mb-4">
                <label className="field-label-main">Full Name*</label>
                <input type="text" className="field-form" required />
              </div>
              <div className="mb-4">
                <label className="field-label-main">Email Address*</label>
                <input type="email" className="field-form" required />
              </div>
              <div className="mb-4">
                <label className="field-label-main">Company*</label>
                <input type="text" className="field-form" required />
              </div>
              <div className="mt-5 mb-4">
                <label className="field-label-main">How can I help you?*</label>
                <textarea className="field-form area" />
              </div>
              <button type="submit" className="button gray">
                Send Message
              </button>
            </form>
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
