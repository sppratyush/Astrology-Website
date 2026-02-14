"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Star, Sparkles, Calendar, BookOpen } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  const [currentQuote, setCurrentQuote] = useState(0)

  const spiritualQuotes = [
    "ॐ सर्वे भवन्तु सुखिनः - May all beings be happy",
    "The stars guide us, wisdom enlightens us",
    "Your destiny is written in the stars, let us help you read it",
    "Ancient wisdom for modern life guidance",
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % spiritualQuotes.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full star-twinkle"></div>
        <div
          className="absolute top-40 right-20 w-3 h-3 bg-orange-400 rounded-full star-twinkle"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-40 left-20 w-5 h-5 bg-purple-400 rounded-full star-twinkle"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 right-10 w-4 h-4 bg-pink-400 rounded-full star-twinkle"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="slide-in-up">
          {/* Spiritual Symbol */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-24 h-24 cosmic-gradient rounded-full flex items-center justify-center floating-animation">
                <Star className="h-12 w-12 text-yellow-300" />
              </div>
              <div className="absolute -top-2 -right-2">
                <Sparkles className="h-8 w-8 text-orange-400 star-twinkle" />
              </div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Divine Astrology</span>
            <br />
            <span className="text-gray-800 text-3xl md:text-4xl lg:text-5xl">Traditional Wisdom, Modern Guidance</span>
          </h1>

          {/* Rotating Spiritual Quotes */}
          <div className="h-16 mb-8 flex items-center justify-center">
            <p className="text-xl md:text-2xl text-gray-700 font-medium transition-all duration-1000 transform">
              {spiritualQuotes[currentQuote]}
            </p>
          </div>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Experience authentic Indian astrology services from our experienced family of astrologers. Get personalized
            Kundali readings, spiritual guidance, and remedies rooted in ancient Vedic traditions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/kundali">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg pulse-glow">
                <BookOpen className="mr-2 h-5 w-5" />
                Generate Free Kundali
              </Button>
            </Link>
            <Link href="/appointment">
              <Button
                size="lg"
                variant="outline"
                className="border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 text-lg bg-white"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Consultation
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-orange-600">25+</div>
              <div className="text-gray-600">Years Experience</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">10,000+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">500+</div>
              <div className="text-gray-600">Kundalis Generated</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-orange-600">24/7</div>
              <div className="text-gray-600">Support Available</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
