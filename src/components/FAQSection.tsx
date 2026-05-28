'use client'

import { useState } from 'react'

const faqs = [
  {
    q: 'General questions about our company',
    a: 'We are a forward-thinking technology company focused on delivering innovative solutions for businesses of all sizes. Our team brings together expertise in design, development, and strategy.',
  },
  {
    q: 'Getting started: FAQ for new learners',
    a: 'Getting started is simple. Create a free account, explore our features during your 14-day trial, and upgrade when you are ready. Our onboarding guide walks you through every step.',
  },
  {
    q: 'Technical queries and troubleshooting',
    a: 'Our support team is available 24/7 to help with any technical issues. You can also browse our comprehensive knowledge base for immediate answers.',
  },
  {
    q: 'Pricing and payment information',
    a: 'We offer flexible pricing plans to suit businesses of all sizes. All plans include core features, and you can upgrade or downgrade at any time.',
  },
  {
    q: 'Certifications and course completion',
    a: 'Upon completing our programs, you receive industry-recognized certifications that validate your skills and knowledge in your chosen field.',
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="max-w-[700px] mx-auto">
      {faqs.map((faq, i) => (
        <div
          key={i}
          className="toggle-main-2 cursor-pointer"
          onClick={() => setOpenIndex(openIndex === i ? null : i)}
        >
          <div className="flex items-center justify-between py-1">
            <div className="qa-text">{faq.q}</div>
            <div
              className="text-[20px] font-light text-[#777] ml-4 transition-transform duration-300"
              style={{ transform: openIndex === i ? 'rotate(45deg)' : 'none' }}
            >
              +
            </div>
          </div>
          {openIndex === i && (
            <div className="pt-3 pb-2">
              <p className="text-[16px]">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
