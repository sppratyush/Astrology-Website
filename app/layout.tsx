import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins, Noto_Sans_Devanagari } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
})
const notoSansDevanagari = Noto_Sans_Devanagari({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["devanagari"],
  variable: "--font-devanagari",
})

export const metadata: Metadata = {
  title: "Divine Astrology - Traditional Indian Astrology Services",
  description:
    "Expert astrology services, Kundali generation, horoscope reading, and spiritual guidance by experienced astrologer family.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${poppins.variable} ${notoSansDevanagari.variable}`}>
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
          <div className="fixed inset-0 bg-[url('/stars-bg.png')] opacity-10 pointer-events-none"></div>
          <Navbar />
          <main className="relative z-10">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
