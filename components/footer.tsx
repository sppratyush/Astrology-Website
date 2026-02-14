import Link from "next/link"
import { Star, Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-orange-900 via-red-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Star className="h-8 w-8 text-yellow-400 star-twinkle" />
              <span className="text-2xl font-bold">Divine Astrology</span>
            </div>
            <p className="text-orange-100 mb-4 leading-relaxed">
              Traditional Indian astrology services by experienced astrologer family. Providing spiritual guidance,
              Kundali generation, and personalized remedies for over 25 years.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-blue-400 hover:text-blue-300 cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-pink-400 hover:text-pink-300 cursor-pointer transition-colors" />
              <Youtube className="h-6 w-6 text-red-400 hover:text-red-300 cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-orange-100 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-orange-100 hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/kundali" className="text-orange-100 hover:text-white transition-colors">
                  Kundali Generator
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="text-orange-100 hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-orange-100 hover:text-white transition-colors">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-yellow-400">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 text-green-400" />
                <span className="text-orange-100">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-orange-100">info@divineastrology.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 text-red-400 mt-1" />
                <span className="text-orange-100">123 Temple Street, Varanasi, UP 221001</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-orange-800 mt-8 pt-8 text-center">
          <p className="text-orange-200">
            © 2024 Divine Astrology. All rights reserved. | Made with ❤️ for spiritual guidance
          </p>
        </div>
      </div>
    </footer>
  )
}
