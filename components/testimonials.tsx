"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai, Maharashtra",
      rating: 5,
      text: "The Kundali reading was incredibly accurate! The family's guidance helped me make important life decisions. Their remedies have brought positive changes in my career.",
      service: "Kundali Reading & Career Guidance",
    },
    {
      name: "Rajesh Kumar",
      location: "Delhi, NCR",
      rating: 5,
      text: "Excellent matchmaking service! The Gun Milan analysis was detailed and helped us understand our compatibility perfectly. Highly recommended for marriage consultations.",
      service: "Matchmaking & Gun Milan",
    },
    {
      name: "Anita Patel",
      location: "Ahmedabad, Gujarat",
      rating: 5,
      text: "The gemstone recommendation has been life-changing. After wearing the suggested stone, I've experienced better health and peace of mind. Thank you for the guidance!",
      service: "Gemstone Consultation",
    },
    {
      name: "Vikram Singh",
      location: "Jaipur, Rajasthan",
      rating: 5,
      text: "Their Muhurat selection for my business launch was perfect. The timing brought great success and prosperity. The family's knowledge is truly remarkable.",
      service: "Muhurat & Business Consultation",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="py-20 bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">What Our Clients Say</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Thousands of satisfied clients have found guidance and peace through our services. Here are some of their
            experiences.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <Card className="bg-white/80 backdrop-blur-sm shadow-2xl border-0">
            <CardContent className="p-8 md:p-12">
              <div className="text-center">
                <Quote className="h-12 w-12 text-orange-400 mx-auto mb-6" />

                <div className="mb-6">
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
                    "{testimonials[currentTestimonial].text}"
                  </p>
                </div>

                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>

                <div className="mb-2">
                  <h4 className="text-xl font-bold text-gray-800">{testimonials[currentTestimonial].name}</h4>
                  <p className="text-gray-600">{testimonials[currentTestimonial].location}</p>
                </div>

                <div className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-full text-sm font-medium">
                  {testimonials[currentTestimonial].service}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Navigation Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentTestimonial ? "bg-orange-500" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-orange-600">4.9/5</div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">1000+</div>
            <div className="text-gray-600">Reviews</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">95%</div>
            <div className="text-gray-600">Satisfaction Rate</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-600">24hrs</div>
            <div className="text-gray-600">Response Time</div>
          </div>
        </div>
      </div>
    </section>
  )
}
