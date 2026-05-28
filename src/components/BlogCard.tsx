import Image from 'next/image'
import Link from 'next/link'

interface BlogCardProps {
  title: string
  slug: string
  date: string
  image: string
}

export function BlogCard({ title, slug, date, image }: BlogCardProps) {
  return (
    <div>
      <Link href={`/news/${slug}`} className="block">
        <div className="relative aspect-[4/3] rounded-[20px] overflow-hidden">
          <Image src={image} alt={title} fill className="object-cover hover:scale-105 transition-transform duration-500" />
        </div>
      </Link>
      <div className="blog-content">
        <p className="data">{date}</p>
        <Link href={`/news/${slug}`} className="blog-title">
          {title}
        </Link>
        <div className="mt-[20px]">
          <Link href={`/news/${slug}`} className="button-line">
            Learn More
            <Image src="/images/next.svg" alt="" width={16} height={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
