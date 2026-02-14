import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, Award, Users, Heart, BookOpen, Gem } from "lucide-react"

export default function AboutPage() {
  const familyMembers = [
    {
      name: "Pandit Ramesh Sharma",
      role: "Senior Astrologer & Family Head",
      experience: "25+ Years",
      specialization: ["Vedic Astrology", "Kundali Reading", "Remedial Astrology"],
      description:
        "Master astrologer with deep knowledge of Vedic scriptures and traditional practices. Specializes in complex chart analysis and spiritual remedies.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Smt. Sunita Sharma",
      role: "Spiritual Counselor & Gemstone Expert",
      experience: "20+ Years",
      specialization: ["Gemstone Therapy", "Spiritual Counseling", "Women's Issues"],
      description:
        "Expert in gemstone therapy and spiritual counseling, particularly helping women navigate life challenges through astrological guidance.",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      name: "Acharya Vikash Sharma",
      role: "Modern Astrology & Technology Integration",
      experience: "15+ Years",
      specialization: ["Digital Astrology", "Muhurat Selection", "Career Guidance"],
      description:
        "Combines traditional astrology with modern technology to provide accurate and accessible astrological services to global clients.",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  const achievements = [
    { icon: Users, title: "10,000+ Happy Clients", description: "Served clients across India and globally" },
    { icon: Award, title: "Certified Astrologers", description: "All family members are certified in Vedic Astrology" },
    { icon: BookOpen, title: "Published Authors", description: "Written articles on astrology in leading magazines" },
    { icon: Star, title: "4.9/5 Rating", description: "Consistently high ratings from satisfied clients" },
  ]

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">About Our Sacred Family</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Three generations of dedicated service in Vedic astrology, carrying forward ancient wisdom with compassion,
            authenticity, and deep spiritual understanding.
          </p>
        </div>

        {/* Mission Statement */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-2xl p-8 md:p-12 mb-16">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Sacred Mission</h2>
            <p className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto">
              "To bridge the ancient wisdom of Vedic astrology with modern life challenges, providing authentic,
              compassionate, and transformative guidance that helps individuals discover their true purpose and navigate
              life's journey with confidence and spiritual awareness."
            </p>
          </div>
        </div>

        {/* Family Members */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Meet Our Astrologer Family</span>
          </h2>

          <div className="space-y-12">
            {familyMembers.map((member, index) => (
              <Card key={index} className="overflow-hidden shadow-xl border-0">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-8 ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                >
                  {/* Image */}
                  <div className={`${index % 2 === 1 ? "lg:col-start-2" : ""}`}>
                    <div className="h-80 bg-gradient-to-br from-orange-200 to-yellow-200 flex items-center justify-center">
                      <div className="text-center">
                        <Users className="h-24 w-24 text-orange-600 mx-auto mb-4" />
                        <p className="text-gray-600">Photo Coming Soon</p>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`p-8 flex flex-col justify-center ${index % 2 === 1 ? "lg:col-start-1" : ""}`}>
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{member.name}</h3>
                      <p className="text-orange-600 font-semibold text-lg">{member.role}</p>
                      <p className="text-gray-600">{member.experience}</p>
                    </div>

                    <p className="text-gray-700 leading-relaxed mb-6">{member.description}</p>

                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">Specializations:</h4>
                      <div className="flex flex-wrap gap-2">
                        {member.specialization.map((spec, specIndex) => (
                          <Badge key={specIndex} variant="secondary" className="bg-orange-100 text-orange-800">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Our Achievements</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon
              return (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-orange-600" />
                    </div>
                    <CardTitle className="text-lg">{achievement.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{achievement.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Values */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            <span className="gradient-text">Our Core Values</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Compassion</h3>
              <p className="text-gray-600">
                We approach every client with empathy and understanding, recognizing that each person's journey is
                unique and deserves respectful guidance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Authenticity</h3>
              <p className="text-gray-600">
                Our practices are rooted in authentic Vedic traditions, passed down through generations without
                compromise to commercial pressures.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gem className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Excellence</h3>
              <p className="text-gray-600">
                We continuously study and refine our knowledge to provide the most accurate and helpful astrological
                guidance possible.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
