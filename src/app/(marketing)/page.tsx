import { Benefits } from '@/features/landing/components/Benefits'
import { ClosingBanner } from '@/features/landing/components/ClosingBanner'
import { Faq } from '@/features/landing/components/Faq'
import { Hero } from '@/features/landing/components/Hero'
import { Platform } from '@/features/landing/components/Platform'
import { Sectors } from '@/features/landing/components/Sectors'
import { Solutions } from '@/features/landing/components/Solutions'
import { Steps } from '@/features/landing/components/Steps'

export default function LandingPage() {
  return (
    <>
      <Hero />
      <Benefits />
      <Solutions />
      <Steps />
      <Platform />
      <Sectors />
      <Faq />
      <ClosingBanner />
    </>
  )
}
