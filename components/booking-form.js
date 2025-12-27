"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"

const divisions = {
  Dhaka: ["Dhaka Metropolitan", "Narayanganj", "Gazipur"],
  Chattogram: ["Chattogram Metropolitan", "Cox's Bazar", "Rangamati"],
  Sylhet: ["Sylhet Metropolitan", "Maulvibazar", "Sunamganj"],
  Rajshahi: ["Rajshahi Metropolitan", "Natore", "Bogra"],
}

export function BookingForm() {
  const searchParams = useSearchParams()
  const serviceId = searchParams.get("service") || "baby-care"

  const serviceRates = {
    "baby-care": 15,
    "elderly-care": 18,
    "sick-care": 20,
  }

  const serviceNames = {
    "baby-care": "Baby Care",
    "elderly-care": "Elderly Care",
    "sick-care": "Sick Care",
  }

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    division: "Dhaka",
    district: "Dhaka Metropolitan",
    city: "",
    address: "",
    serviceDate: "",
    startTime: "09:00",
    duration: 2,
    specialRequests: "",
  })

  const [totalCost, setTotalCost] = useState(0)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const hourlyRate = serviceRates[serviceId] || 15
    setTotalCost(hourlyRate * (formData.duration || 1))
  }, [formData.duration, serviceId])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (name === "division") {
      const firstDistrict = divisions[value]?.[0] || ""
      setFormData((prev) => ({
        ...prev,
        district: firstDistrict,
      }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        division: "Dhaka",
        district: "Dhaka Metropolitan",
        city: "",
        address: "",
        serviceDate: "",
        startTime: "09:00",
        duration: 2,
        specialRequests: "",
      })
    }, 3000)
  }

  return (
    <div className="grid md:grid-cols-3 gap-8">
      {/* Booking Form */}
      <form onSubmit={handleSubmit} className="md:col-span-2 space-y-6">
        {submitted && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-4 rounded-lg">
            <p className="font-bold">Booking Submitted Successfully!</p>
            <p className="text-sm">Your booking request has been received. A caretaker will be assigned soon.</p>
          </div>
        )}

        {/* Personal Information */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Personal Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your full name"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="+880-123-456-7890"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Location Information */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Service Location</h2>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Division *</label>
                <select
                  name="division"
                  value={formData.division}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {Object.keys(divisions).map((div) => (
                    <option key={div} value={div}>
                      {div}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">District *</label>
                <select
                  name="district"
                  value={formData.district}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {divisions[formData.division]?.map((district) => (
                    <option key={district} value={district}>
                      {district}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">City / Area *</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Gulshan, Banani, Baridhara"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Full Address *</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter your full address with house number and street name"
              />
            </div>
          </div>
        </div>

        {/* Booking Details */}
        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="text-xl font-bold mb-6">Service Details</h2>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Service Date *</label>
                <input
                  type="date"
                  name="serviceDate"
                  value={formData.serviceDate}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Start Time *</label>
                <input
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Duration (Hours) *</label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((hrs) => (
                  <option key={hrs} value={hrs}>
                    {hrs} {hrs === 1 ? "hour" : "hours"}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">Special Requests</label>
              <textarea
                name="specialRequests"
                value={formData.specialRequests}
                onChange={handleChange}
                rows="3"
                className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Any special requirements or preferences for the caretaker?"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
        >
          Continue to Payment
        </button>
      </form>

      {/* Booking Summary */}
      <div className="md:col-span-1">
        <div className="bg-card border border-border rounded-lg p-6 sticky top-20">
          <h3 className="text-xl font-bold mb-6">Booking Summary</h3>

          <div className="space-y-4 pb-6 border-b border-border">
            <div>
              <p className="text-sm text-muted-foreground">Service</p>
              <p className="font-semibold">{serviceNames[serviceId]}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-semibold">{formData.serviceDate || "Not selected"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="font-semibold">{formData.startTime}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-semibold">{formData.duration} hours</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Location</p>
              <p className="font-semibold text-sm">{formData.city || formData.district || "Not specified"}</p>
            </div>
          </div>

          <div className="space-y-3 py-6 border-b border-border">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Hourly Rate</span>
              <span className="font-semibold">${serviceRates[serviceId]}/hr</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Duration</span>
              <span className="font-semibold">{formData.duration} hours</span>
            </div>
          </div>

          <div className="py-6 space-y-1">
            <div className="flex justify-between text-lg">
              <span className="font-bold">Total Cost</span>
              <span className="font-bold text-primary text-2xl">${totalCost}</span>
            </div>
            <p className="text-xs text-muted-foreground">Taxes and fees may apply</p>
          </div>

          <div className="space-y-3 pt-6 border-t border-border">
            <div className="bg-blue-50 border border-blue-200 rounded p-3 text-sm text-blue-800">
              <p className="font-semibold mb-1">Next Steps</p>
              <ul className="space-y-1 text-xs">
                <li>• Complete your booking</li>
                <li>• Receive caretaker profile</li>
                <li>• Confirm appointment</li>
                <li>• Service day arrives</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
