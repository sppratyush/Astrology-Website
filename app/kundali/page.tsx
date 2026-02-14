"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Star, Download, Calendar, MapPin, Clock, User } from "lucide-react"

export default function KundaliPage() {
  const [formData, setFormData] = useState({
    name: "",
    gender: "",
    dateOfBirth: "",
    timeOfBirth: "",
    placeOfBirth: "",
    latitude: "",
    longitude: "",
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [kundaliGenerated, setKundaliGenerated] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleGenerateKundali = async () => {
    setIsGenerating(true)
    // Simulate API call
    setTimeout(() => {
      setIsGenerating(false)
      setKundaliGenerated(true)
    }, 3000)
  }

  const mockKundaliData = {
    basicInfo: {
      name: formData.name || "Sample Name",
      dateOfBirth: formData.dateOfBirth || "1990-01-01",
      timeOfBirth: formData.timeOfBirth || "10:30",
      placeOfBirth: formData.placeOfBirth || "Mumbai, India",
    },
    planetaryPositions: [
      { planet: "Sun (Surya)", sign: "Capricorn", degree: "15°23'", house: "1st House" },
      { planet: "Moon (Chandra)", sign: "Taurus", degree: "28°45'", house: "5th House" },
      { planet: "Mars (Mangal)", sign: "Aries", degree: "12°18'", house: "4th House" },
      { planet: "Mercury (Budh)", sign: "Sagittarius", degree: "22°56'", house: "12th House" },
      { planet: "Jupiter (Guru)", sign: "Pisces", degree: "8°34'", house: "3rd House" },
      { planet: "Venus (Shukra)", sign: "Aquarius", degree: "19°12'", house: "2nd House" },
      { planet: "Saturn (Shani)", sign: "Capricorn", degree: "25°48'", house: "1st House" },
    ],
    doshas: [
      { name: "Mangal Dosha", status: "Present", severity: "Medium", remedy: "Perform Mangal Shanti Puja" },
      { name: "Kaal Sarp Dosha", status: "Absent", severity: "None", remedy: "No remedy required" },
      { name: "Pitra Dosha", status: "Mild", severity: "Low", remedy: "Perform Pitra Paksha rituals" },
    ],
    predictions: {
      career: "Strong potential in business and leadership roles. Jupiter's position indicates success after age 30.",
      marriage: "Marriage likely between 25-28 years. Venus position suggests a harmonious relationship.",
      health: "Generally good health. Take care of digestive system due to Mars position.",
      wealth: "Gradual wealth accumulation. Property investments will be beneficial.",
    },
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Free Kundali Generator</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Generate your personalized Vedic birth chart with detailed planetary positions, doshas analysis, and life
            predictions based on ancient astrological principles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Input Form */}
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">
                <Star className="inline-block mr-2 h-6 w-6 text-orange-500" />
                Enter Your Birth Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center">
                  <User className="h-4 w-4 mr-2 text-orange-500" />
                  Full Name
                </Label>
                <Input
                  id="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select onValueChange={(value) => handleInputChange("gender", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob" className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                  Date of Birth
                </Label>
                <Input
                  id="dob"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tob" className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-orange-500" />
                  Time of Birth
                </Label>
                <Input
                  id="tob"
                  type="time"
                  value={formData.timeOfBirth}
                  onChange={(e) => handleInputChange("timeOfBirth", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="pob" className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-orange-500" />
                  Place of Birth
                </Label>
                <Input
                  id="pob"
                  placeholder="City, State, Country"
                  value={formData.placeOfBirth}
                  onChange={(e) => handleInputChange("placeOfBirth", e.target.value)}
                />
              </div>

              <Button
                onClick={handleGenerateKundali}
                disabled={isGenerating || !formData.name || !formData.dateOfBirth}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg"
              >
                {isGenerating ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Generating Kundali...
                  </>
                ) : (
                  <>
                    <Star className="mr-2 h-5 w-5" />
                    Generate Free Kundali
                  </>
                )}
              </Button>

              <p className="text-sm text-gray-600 text-center">
                Your personal information is secure and will not be shared with third parties.
              </p>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {!kundaliGenerated ? (
              <Card className="shadow-xl border-0 h-fit">
                <CardContent className="p-12 text-center">
                  <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Star className="h-12 w-12 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Your Kundali Awaits</h3>
                  <p className="text-gray-600">
                    Fill in your birth details to generate your personalized Vedic birth chart with detailed analysis
                    and predictions.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {/* Basic Info */}
                <Card className="shadow-xl border-0">
                  <CardHeader>
                    <CardTitle className="text-xl">Basic Information</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <strong>Name:</strong> {mockKundaliData.basicInfo.name}
                      </div>
                      <div>
                        <strong>Date:</strong> {mockKundaliData.basicInfo.dateOfBirth}
                      </div>
                      <div>
                        <strong>Time:</strong> {mockKundaliData.basicInfo.timeOfBirth}
                      </div>
                      <div>
                        <strong>Place:</strong> {mockKundaliData.basicInfo.placeOfBirth}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Planetary Positions */}
                <Card className="shadow-xl border-0">
                  <CardHeader>
                    <CardTitle className="text-xl">Planetary Positions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockKundaliData.planetaryPositions.map((planet, index) => (
                        <div key={index} className="flex justify-between items-center p-3 bg-orange-50 rounded-lg">
                          <div className="font-medium">{planet.planet}</div>
                          <div className="text-sm text-gray-600">
                            {planet.sign} - {planet.degree} ({planet.house})
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Doshas */}
                <Card className="shadow-xl border-0">
                  <CardHeader>
                    <CardTitle className="text-xl">Dosha Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {mockKundaliData.doshas.map((dosha, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{dosha.name}</span>
                            <span
                              className={`px-2 py-1 rounded text-xs ${
                                dosha.status === "Present"
                                  ? "bg-red-100 text-red-800"
                                  : dosha.status === "Mild"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-green-100 text-green-800"
                              }`}
                            >
                              {dosha.status}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">{dosha.remedy}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Download Button */}
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white py-3">
                  <Download className="mr-2 h-5 w-5" />
                  Download Complete Kundali PDF
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">What You Get</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Star className="h-12 w-12 text-orange-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Detailed Birth Chart</h3>
                <p className="text-gray-600">Complete planetary positions and house analysis</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Calendar className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Dosha Analysis</h3>
                <p className="text-gray-600">Identification of doshas with remedial measures</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Download className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">PDF Download</h3>
                <p className="text-gray-600">Downloadable detailed report for future reference</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
