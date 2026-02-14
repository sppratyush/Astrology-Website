"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, Clock, Phone, Video, MapPin, User, Mail, MessageSquare } from "lucide-react"

export default function AppointmentPage() {
  const [selectedService, setSelectedService] = useState("")
  const [selectedMode, setSelectedMode] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const services = [
    { value: "kundali", label: "Kundali Reading & Analysis - ₹2,500", duration: "60 min" },
    { value: "matchmaking", label: "Matchmaking & Gun Milan - ₹1,800", duration: "45 min" },
    { value: "gemstone", label: "Gemstone Consultation - ₹1,200", duration: "30 min" },
    { value: "muhurat", label: "Muhurat & Timing - ₹800", duration: "20 min" },
    { value: "remedies", label: "Remedies & Solutions - ₹1,500", duration: "40 min" },
    { value: "horoscope", label: "Horoscope Reading - ₹500", duration: "15 min" },
  ]

  const consultationModes = [
    {
      value: "online",
      label: "Online Video Call",
      icon: Video,
      description: "Convenient video consultation from anywhere",
    },
    { value: "phone", label: "Phone Call", icon: Phone, description: "Traditional phone consultation" },
    { value: "in-person", label: "In-Person Visit", icon: MapPin, description: "Visit our center in Varanasi" },
  ]

  const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
    "05:30 PM",
    "06:00 PM",
    "06:30 PM",
    "07:00 PM",
    "07:30 PM",
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Appointment request submitted! We will contact you shortly to confirm.")
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Book Your Consultation</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Schedule a personalized astrology consultation with our experienced family of astrologers. Choose your
            preferred service, mode, and timing.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-2xl font-bold">
                  <Calendar className="inline-block mr-2 h-6 w-6 text-orange-500" />
                  Schedule Your Session
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Selection */}
                  <div className="space-y-2">
                    <Label>Select Service</Label>
                    <Select onValueChange={setSelectedService}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your consultation type" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Consultation Mode */}
                  <div className="space-y-4">
                    <Label>Consultation Mode</Label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {consultationModes.map((mode) => {
                        const IconComponent = mode.icon
                        return (
                          <Card
                            key={mode.value}
                            className={`cursor-pointer transition-all hover:shadow-md ${
                              selectedMode === mode.value ? "ring-2 ring-orange-500 bg-orange-50" : ""
                            }`}
                            onClick={() => setSelectedMode(mode.value)}
                          >
                            <CardContent className="p-4 text-center">
                              <IconComponent className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                              <h3 className="font-semibold text-sm">{mode.label}</h3>
                              <p className="text-xs text-gray-600 mt-1">{mode.description}</p>
                            </CardContent>
                          </Card>
                        )
                      })}
                    </div>
                  </div>

                  {/* Date Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Preferred Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Preferred Time</Label>
                      <Select onValueChange={setSelectedTime}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time slot" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Personal Information</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center">
                          <Phone className="h-4 w-4 mr-2 text-orange-500" />
                          Phone Number
                        </Label>
                        <Input
                          id="phone"
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-orange-500" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="flex items-center">
                        <MessageSquare className="h-4 w-4 mr-2 text-orange-500" />
                        Specific Questions or Concerns
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Please share any specific questions or areas you'd like to focus on during the consultation..."
                        value={formData.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        rows={4}
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 text-lg"
                    disabled={
                      !selectedService ||
                      !selectedMode ||
                      !selectedDate ||
                      !selectedTime ||
                      !formData.name ||
                      !formData.phone ||
                      !formData.email
                    }
                  >
                    Book Appointment
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary & Info */}
          <div className="space-y-6">
            {/* Booking Summary */}
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-xl">Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {selectedService && (
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <div className="font-semibold text-orange-800">
                      {services.find((s) => s.value === selectedService)?.label.split(" - ")[0]}
                    </div>
                    <div className="text-sm text-orange-600">
                      {services.find((s) => s.value === selectedService)?.duration} •{" "}
                      {services.find((s) => s.value === selectedService)?.label.split(" - ")[1]}
                    </div>
                  </div>
                )}

                {selectedMode && (
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Mode:</span>
                    <span>{consultationModes.find((m) => m.value === selectedMode)?.label}</span>
                  </div>
                )}

                {selectedDate && (
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Date:</span>
                    <span>{new Date(selectedDate).toLocaleDateString()}</span>
                  </div>
                )}

                {selectedTime && (
                  <div className="flex items-center space-x-2">
                    <span className="font-medium">Time:</span>
                    <span>{selectedTime}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Contact Info */}
            <Card className="shadow-xl border-0">
              <CardHeader>
                <CardTitle className="text-xl">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-green-500" />
                  <div>
                    <div className="font-medium">Call Us</div>
                    <div className="text-sm text-gray-600">+91 98765 43210</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-blue-500" />
                  <div>
                    <div className="font-medium">Email Us</div>
                    <div className="text-sm text-gray-600">info@divineastrology.com</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <div>
                    <div className="font-medium">Available Hours</div>
                    <div className="text-sm text-gray-600">9:00 AM - 8:00 PM (IST)</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Notes */}
            <Card className="shadow-xl border-0 bg-yellow-50">
              <CardHeader>
                <CardTitle className="text-xl text-yellow-800">Important Notes</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-yellow-700 space-y-2">
                <p>• Please have your accurate birth details ready (date, time, place)</p>
                <p>• Consultation fees are payable at the time of booking</p>
                <p>• Cancellations must be made 24 hours in advance</p>
                <p>• You will receive a confirmation call/email within 2 hours</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
