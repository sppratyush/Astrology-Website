import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, Heart, Gem, Calendar, Zap, Star, Clock, Phone, ArrowRight } from "lucide-react"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: BookOpen,
      title: "Kundali Reading & Analysis",
      description:
        "Complete birth chart analysis with detailed planetary positions, house interpretations, and life predictions.",
      features: ["Birth Chart Analysis", "Planetary Positions", "Dasha Predictions", "Life Events Timing"],
      price: "₹2,500",
      duration: "60 minutes",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: Heart,
      title: "Matchmaking & Gun Milan",
      description:
        "Comprehensive compatibility analysis for marriage with Gun Milan scoring and relationship guidance.",
      features: ["36 Gun Analysis", "Compatibility Score", "Mangal Dosha Check", "Marriage Timing"],
      price: "₹1,800",
      duration: "45 minutes",
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      icon: Gem,
      title: "Gemstone Consultation",
      description:
        "Personalized gemstone recommendations based on your planetary positions and current life challenges.",
      features: ["Planetary Analysis", "Gemstone Selection", "Wearing Instructions", "Activation Rituals"],
      price: "₹1,200",
      duration: "30 minutes",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: Calendar,
      title: "Muhurat & Timing",
      description: "Find the most auspicious timing for important life events, ceremonies, and new beginnings.",
      features: ["Event Planning", "Auspicious Dates", "Time Selection", "Ritual Guidance"],
      price: "₹800",
      duration: "20 minutes",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Zap,
      title: "Remedies & Solutions",
      description:
        "Personalized Vedic remedies, mantras, and rituals to overcome life challenges and enhance positive energies.",
      features: ["Problem Analysis", "Customized Remedies", "Mantra Guidance", "Ritual Instructions"],
      price: "₹1,500",
      duration: "40 minutes",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: Star,
      title: "Horoscope Readings",
      description: "Daily, weekly, monthly, and yearly horoscope readings with detailed predictions and guidance.",
      features: ["Daily Predictions", "Weekly Overview", "Monthly Forecast", "Yearly Analysis"],
      price: "₹500",
      duration: "15 minutes",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
  ]

  const specialServices = [
    {
      title: "Career & Business Consultation",
      description: "Detailed analysis for career growth, business ventures, and professional success timing.",
      price: "₹3,000",
      features: ["Career Path Analysis", "Business Timing", "Partnership Compatibility", "Success Periods"],
    },
    {
      title: "Health & Wellness Astrology",
      description: "Health predictions, disease timing, and remedial measures for physical and mental well-being.",
      price: "₹2,200",
      features: ["Health Analysis", "Disease Prediction", "Remedial Measures", "Lifestyle Guidance"],
    },
    {
      title: "Property & Investment Guidance",
      description: "Astrological guidance for property purchases, investments, and wealth accumulation timing.",
      price: "₹2,800",
      features: ["Investment Timing", "Property Analysis", "Wealth Periods", "Financial Planning"],
    },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Our Astrology Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive Vedic astrology services tailored to guide you through life's journey with ancient wisdom and
            modern understanding.
          </p>
        </div>

        {/* Main Services */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Core Services</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon
              return (
                <Card
                  key={index}
                  className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg"
                >
                  <CardHeader className="text-center">
                    <div
                      className={`w-16 h-16 ${service.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}
                    >
                      <IconComponent className={`h-8 w-8 ${service.color}`} />
                    </div>
                    <CardTitle className="text-xl font-bold text-gray-800">{service.title}</CardTitle>
                    <div className="flex justify-center items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {service.duration}
                      </div>
                      <div className="text-lg font-bold text-orange-600">{service.price}</div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4 text-center">{service.description}</p>
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm">
                          <Star className="h-3 w-3 text-orange-400 mr-2" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    <Link href="/appointment">
                      <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">Book Now</Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Special Services */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Specialized Consultations</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {specialServices.map((service, index) => (
              <Card key={index} className="shadow-xl border-0 hover:shadow-2xl transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-800">{service.title}</CardTitle>
                  <div className="text-2xl font-bold text-orange-600">{service.price}</div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center text-sm">
                        <ArrowRight className="h-3 w-3 text-orange-400 mr-2" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <Link href="/appointment">
                    <Button
                      variant="outline"
                      className="w-full border-orange-500 text-orange-600 hover:bg-orange-50 bg-white"
                    >
                      Schedule Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Service Process */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">How It Works</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">1</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Book Appointment</h3>
              <p className="text-gray-600">Choose your service and preferred time slot</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">2</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Provide Details</h3>
              <p className="text-gray-600">Share your birth details and specific questions</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">3</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Consultation</h3>
              <p className="text-gray-600">Detailed analysis and personalized guidance</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-lg font-bold mb-2">Follow-up</h3>
              <p className="text-gray-600">Receive detailed report and ongoing support</p>
            </div>
          </div>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Discover Your Path?</h2>
          <p className="text-xl mb-8 opacity-90">
            Book a consultation today and let our experienced astrologers guide you towards a brighter future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment">
              <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100 px-8">
                <Calendar className="mr-2 h-5 w-5" />
                Book Consultation
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20 px-8">
              <Phone className="mr-2 h-5 w-5" />
              Call Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
