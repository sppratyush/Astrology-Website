import { Button } from "@/components/ui/button"
import { Phone, MessageCircle, Calendar, BookOpen } from "lucide-react"
import Link from "next/link"

export default function CallToAction() {
  return (
    <section className="py-20 cosmic-gradient text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-4 h-4 bg-yellow-400 rounded-full star-twinkle"></div>
        <div
          className="absolute top-20 right-20 w-3 h-3 bg-orange-400 rounded-full star-twinkle"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-20 w-5 h-5 bg-purple-400 rounded-full star-twinkle"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-10 right-10 w-4 h-4 bg-pink-400 rounded-full star-twinkle"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Discover Your Destiny?</h2>
        <p className="text-xl md:text-2xl text-orange-100 mb-12 max-w-3xl mx-auto">
          Take the first step towards understanding your life's path. Our experienced astrologers are here to guide you
          with ancient wisdom and modern insights.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Link href="/kundali">
            <Button
              size="lg"
              variant="outline"
              className="w-full h-20 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
            >
              <div className="text-center">
                <BookOpen className="h-6 w-6 mx-auto mb-2" />
                <div className="text-sm font-medium">Free Kundali</div>
              </div>
            </Button>
          </Link>

          <Link href="/appointment">
            <Button
              size="lg"
              variant="outline"
              className="w-full h-20 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
            >
              <div className="text-center">
                <Calendar className="h-6 w-6 mx-auto mb-2" />
                <div className="text-sm font-medium">Book Consultation</div>
              </div>
            </Button>
          </Link>

          <Button
            size="lg"
            variant="outline"
            className="w-full h-20 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
          >
            <div className="text-center">
              <Phone className="h-6 w-6 mx-auto mb-2" />
              <div className="text-sm font-medium">Call Now</div>
            </div>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="w-full h-20 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
          >
            <div className="text-center">
              <MessageCircle className="h-6 w-6 mx-auto mb-2" />
              <div className="text-sm font-medium">WhatsApp</div>
            </div>
          </Button>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-4">Special Offer for New Clients</h3>
          <p className="text-orange-100 mb-6">
            Get your first consultation at 50% off! Limited time offer for new clients seeking spiritual guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/appointment">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold px-8">
                Claim Offer Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20">
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
