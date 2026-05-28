import Image from 'next/image'
import Link from 'next/link'
import { TeamCard } from '@/components/TeamCard'
import { StatsSection } from '@/components/StatsSection'

const team = [
  { name: 'John Mitchell', image: '/images/team-2.jpg' },
  { name: 'Henry Mitchell', image: '/images/team-2_1.jpg' },
  { name: 'Michael Doe', image: '/images/team-1.jpg' },
  { name: 'Sarah Thompson', image: '/images/team-3.jpg' },
]

export default function AboutPage() {
  return (
    <>
      <section className="hero for-inner">
        <div className="container">
          <div className="flex flex-col items-center">
            <h1 className="display-1 text-center">About us</h1>
            <div className="max-w-[50%] mt-4">
              <p className="subhead-center">
                Deeply immersed in a culture of strategic inventiveness and{' '}
                <span className="gray-color">adept issue resolution.</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="relative rounded-[30px] overflow-hidden">
            <Image src="/images/Inner.jpg" alt="About" width={2000} height={1000} className="w-full object-cover max-h-[500px]" />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-[5%]">
              <div className="video-wrapper mb-6">
                <div className="circle-play" style={{ background: 'white' }} />
              </div>
              <p className="subhead-center main text-white">
                Meet the skilled and committed team members <span className="opacity-60">behind our startup.</span>
              </p>
              <p className="text-white/80 text-[18px] text-center max-w-[600px] mt-3">
                Introduce yourself to our startup&apos;s passionate and talented team.
              </p>
              <div className="mt-5">
                <Link href="/contact" className="button-dark">
                  Get started - it&apos;s free
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-[130px]">
            <p className="subhead-center main">
              We are a team of great designers, <span className="gray-color">problem solvers, and passionate.</span>
            </p>
            <div className="mt-[50px] team-grid">
              {team.map((member) => (
                <TeamCard key={member.name} {...member} />
              ))}
            </div>
          </div>

          <div className="mt-[150px]">
            <p className="subhead-center">
              Our achievements are widespread <span className="gray-color">across different fields.</span>
            </p>
            <div className="mt-[50px]">
              <StatsSection />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
