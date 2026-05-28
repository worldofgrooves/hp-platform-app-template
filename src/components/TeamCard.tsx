import Image from 'next/image'

interface TeamCardProps {
  name: string
  image: string
}

export function TeamCard({ name, image }: TeamCardProps) {
  return (
    <div className="text-center">
      <div className="photo-line-animation">
        <Image src={image} alt={name} width={667} height={667} className="w-full object-cover" />
      </div>
      <div className="mt-5 pt-3">
        <h2 className="team-title">{name}</h2>
      </div>
      <div className="mt-5 flex justify-center gap-[5px]">
        {['X', 'In', 'Dr', 'Li'].map((s) => (
          <a key={s} href="#" className="social-icon sm">
            <span className="text-[11px] font-bold text-black/40">{s}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
