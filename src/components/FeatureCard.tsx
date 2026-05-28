import Image from 'next/image'
import Link from 'next/link'

interface FeatureCardProps {
  icon: string
  title: string
  description: string
  variant?: 'default' | 'second' | 'third'
}

export function FeatureCard({ icon, title, description, variant = 'default' }: FeatureCardProps) {
  const bgColor = variant === 'second' ? 'bg-[#e8f0fe]' : variant === 'third' ? 'bg-[#fef3e8]' : 'bg-[#f5f5f7]'

  return (
    <div>
      <div className={`w-[80px] h-[80px] rounded-[20px] ${bgColor} flex items-center justify-center`}>
        <Image src={icon} alt="" width={40} height={40} />
      </div>
      <div className="mt-[30px]">
        <h3 className="text-[24px] font-[500] leading-[30px] m-0">{title}</h3>
      </div>
      <div className="mt-[15px]">
        <p>{description}</p>
      </div>
      <div className="mt-[20px]">
        <Link href="/pricing" className="button-line">
          Learn More
          <Image src="/images/next.svg" alt="" width={16} height={16} />
        </Link>
      </div>
    </div>
  )
}
