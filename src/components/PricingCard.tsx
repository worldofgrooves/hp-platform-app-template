import Image from 'next/image'

interface PricingCardProps {
  name: string
  price: number
  description: string
  features: string[]
  icon?: string
}

export function PricingCard({ name, price, description, features, icon }: PricingCardProps) {
  return (
    <div className="relative mt-[55px]">
      <div className="pricing-box">
        <div className="pricing-icon">
          {icon && <Image src={icon} alt="" width={40} height={40} className="invert" />}
        </div>
        <div className="pricing-title">{name}</div>
        <div className="price">
          ${price}
          <span className="text-[#777] text-[16px] font-[400]">/mo</span>
        </div>
        <p className="text-[16px]">{description}</p>
        <div className="mt-[30px] space-y-2 text-left w-full">
          {features.map((feature, i) => (
            <p key={i} className="text-[16px]">
              {feature}
            </p>
          ))}
        </div>
        <div className="mt-[30px] w-full">
          <a href="/contact" className="button gray w-full text-center justify-center">
            Let&apos;s Work
          </a>
        </div>
      </div>
    </div>
  )
}
