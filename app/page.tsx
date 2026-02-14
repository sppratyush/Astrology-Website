import Hero from "@/components/hero"
import ServicesPreview from "@/components/services-preview"
import Testimonials from "@/components/testimonials"
import FamilyIntro from "@/components/family-intro"
import CallToAction from "@/components/call-to-action"

export default function HomePage() {
  return (
    <div className="space-y-0">
      <Hero />
      <FamilyIntro />
      <ServicesPreview />
      <Testimonials />
      <CallToAction />
    </div>
  )
}
