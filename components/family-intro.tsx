import { Users, Award, Heart, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function FamilyIntro() {
  return (
    <section className="py-20 bg-gradient-to-r from-orange-50 to-yellow-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Our Sacred Family Legacy</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Three generations of dedicated astrologers serving the spiritual needs of thousands, carrying forward the
            ancient Vedic traditions with love and devotion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Family Image */}
          <div className="relative">
            <div className="bg-gradient-to-br from-orange-200 to-yellow-200 rounded-2xl p-8 h-96 flex items-center justify-center">
              <div className="text-center">
                <Users className="h-24 w-24 text-orange-600 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">Family Photo Coming Soon</p>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-yellow-400 rounded-full p-3">
              <Star className="h-6 w-6 text-white" />
            </div>
          </div>

          {/* Family Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">The Sharma Family Tradition</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our family has been practicing Vedic astrology for over 25 years, with deep roots in the holy city of
                Varanasi. We combine traditional knowledge passed down through generations with modern accessibility to
                serve clients worldwide.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                <CardContent className="pt-4">
                  <Award className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800">Certified</h4>
                  <p className="text-sm text-gray-600">Vedic Astrology</p>
                </CardContent>
              </Card>

              <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                <CardContent className="pt-4">
                  <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800">Compassionate</h4>
                  <p className="text-sm text-gray-600">Personal Care</p>
                </CardContent>
              </Card>

              <Card className="text-center p-4 hover:shadow-lg transition-shadow">
                <CardContent className="pt-4">
                  <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                  <h4 className="font-semibold text-gray-800">Experienced</h4>
                  <p className="text-sm text-gray-600">25+ Years</p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-orange-100 rounded-lg p-6">
              <h4 className="font-semibold text-orange-800 mb-2">Our Mission</h4>
              <p className="text-orange-700">
                "To bridge ancient Vedic wisdom with modern life, helping individuals find their true path through
                personalized astrological guidance and spiritual remedies."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
