import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Gem, Calendar, Zap, Star, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ServicesPreview() {
  const services = [
    {
      icon: BookOpen,
      title: "Kundali Reading",
      description: "Complete birth chart analysis with planetary positions, doshas, and life predictions.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Heart,
      title: "Matchmaking",
      description: "Gun Milan compatibility analysis for marriage and relationship harmony.",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      icon: Gem,
      title: "Gemstone Consultation",
      description: "Personalized gemstone recommendations based on your planetary positions.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Calendar,
      title: "Muhurat Finder",
      description: "Auspicious timing for important life events, ceremonies, and new beginnings.",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Zap,
      title: "Remedies & Solutions",
      description: "Personalized Vedic remedies, mantras, and rituals for life challenges.",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: Star,
      title: "Daily Horoscope",
      description: "Personalized daily, weekly, and monthly horoscope readings and guidance.",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Our Sacred Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive astrological services rooted in ancient Vedic traditions, tailored for your spiritual journey
            and life guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <Card
                key={index}
                className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
              >
                <CardHeader className="text-center pb-4">
                  <div
                    className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
                  >
                    <IconComponent className={`h-8 w-8 ${service.color}`} />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/services">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
