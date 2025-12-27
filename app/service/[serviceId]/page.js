"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { useState } from "react"

const serviceData = {
  "baby-care": {
    title: "Baby Care & Babysitting",
    description: "Professional babysitters for your little ones with first aid certification",
    hourlyRate: 15,
    icon: "👶",
    rating: 4.8,
    reviews: 342,
    fullDescription:
      "Our baby care service provides safe, nurturing, and professional childcare for infants and young children. All our caregivers are certified in infant CPR and first aid, with extensive experience in child development and safety.",
    features: [
      "Certified in Infant CPR & First Aid",
      "Background checked & verified",
      "Flexible scheduling options",
      "Real-time updates to parents",
      "Child development expertise",
      "Safe & secure environment",
    ],
    qualifications: [
      "First Aid Certification Required",
      "Minimum 3 years childcare experience",
      "Background check clearance",
      "References from previous families",
      "Child development knowledge",
    ],
    pricing: [
      { hours: "1-2 hours", rate: "$15/hour" },
      { hours: "3-5 hours", rate: "$14/hour" },
      { hours: "6+ hours", rate: "$13/hour" },
      { hours: "Weekend premium", rate: "+$2/hour" },
    ],
    specialists: 245,
  },
  "elderly-care": {
    title: "Elderly Care & Companionship",
    description: "Compassionate care for seniors with experience in health management",
    hourlyRate: 18,
    icon: "👴",
    rating: 4.9,
    reviews: 289,
    fullDescription:
      "Our elderly care service provides compassionate, respectful care for seniors. Our caretakers are trained in mobility assistance, medication management, and emotional support to enhance quality of life.",
    features: [
      "Mobility & physical assistance",
      "Medication management support",
      "Meal preparation & nutrition",
      "Household tasks & errands",
      "Companionship & emotional support",
      "Health monitoring",
    ],
    qualifications: [
      "Elder care certification preferred",
      "Experience with seniors (5+ years)",
      "Patient and compassionate nature",
      "Physical fitness for mobility assistance",
      "Health & safety knowledge",
    ],
    pricing: [
      { hours: "1-2 hours", rate: "$18/hour" },
      { hours: "3-5 hours", rate: "$17/hour" },
      { hours: "6+ hours", rate: "$16/hour" },
      { hours: "Overnight care", rate: "$150/night" },
    ],
    specialists: 178,
  },
  "sick-care": {
    title: "Sick & Special Care Services",
    description: "Specialized care for those recovering or managing chronic conditions",
    hourlyRate: 20,
    icon: "🏥",
    rating: 4.7,
    reviews: 156,
    fullDescription:
      "Our sick care service provides specialized attention for patients recovering from surgery or managing chronic health conditions. All caregivers have medical training and experience with common health management tasks.",
    features: [
      "Medical background & training",
      "Post-surgery care expertise",
      "Chronic disease management",
      "Wound care & dressing changes",
      "Physical therapy assistance",
      "Doctor appointment coordination",
    ],
    qualifications: [
      "Nursing or medical background",
      "Specialized health certifications",
      "Experience with patient care (7+ years)",
      "Knowledge of medications & health protocols",
      "Ability to monitor vital signs",
    ],
    pricing: [
      { hours: "1-2 hours", rate: "$20/hour" },
      { hours: "3-5 hours", rate: "$19/hour" },
      { hours: "6+ hours", rate: "$18/hour" },
      { hours: "24-hour care", rate: "$400/day" },
    ],
    specialists: 112,
  },
}

export default function ServiceDetailPage({ params }) {
  const service = serviceData[params.serviceId] || serviceData["baby-care"]
  const [selectedPlan, setSelectedPlan] = useState(null)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Service Header */}
        <div className="mb-12 pb-8 border-b border-border">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="flex-1">
              <div className="text-5xl mb-4">{service.icon}</div>
              <h1 className="text-4xl font-bold mb-4 text-balance">{service.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{service.description}</p>

              <div className="flex flex-wrap gap-6 mb-6">
                <div>
                  <div className="text-3xl font-bold text-primary">${service.hourlyRate}</div>
                  <p className="text-muted-foreground text-sm">per hour</p>
                </div>
                <div>
                  <div className="text-lg font-bold">★ {service.rating}</div>
                  <p className="text-muted-foreground text-sm">({service.reviews} reviews)</p>
                </div>
                <div>
                  <div className="text-lg font-bold">{service.specialists}</div>
                  <p className="text-muted-foreground text-sm">specialists available</p>
                </div>
              </div>

              <Link
                href={`/booking?service=${params.serviceId}`}
                className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            {/* About Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">About This Service</h2>
              <p className="text-muted-foreground mb-6">{service.fullDescription}</p>
            </section>

            {/* Features */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">What's Included</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-primary text-xl flex-shrink-0">✓</span>
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Qualifications */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-4">Caretaker Qualifications</h2>
              <ul className="space-y-3">
                {service.qualifications.map((qual, idx) => (
                  <li key={idx} className="flex gap-3 text-muted-foreground">
                    <span className="text-primary flex-shrink-0">→</span>
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-1">
            {/* Pricing Plans */}
            <div className="bg-card border border-border rounded-lg p-6 sticky top-20">
              <h3 className="text-xl font-bold mb-6">Pricing Plans</h3>
              <div className="space-y-3 mb-6">
                {service.pricing.map((plan, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedPlan(idx)}
                    className={`w-full p-4 rounded-lg border-2 transition text-left ${
                      selectedPlan === idx ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="font-semibold">{plan.hours}</div>
                    <div className="text-primary font-bold">{plan.rate}</div>
                  </button>
                ))}
              </div>

              <Link
                href={`/booking?service=${params.serviceId}`}
                className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-center font-semibold block mb-3"
              >
                Book Service
              </Link>

              <p className="text-xs text-muted-foreground text-center">Money-back guarantee if not satisfied</p>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <section className="mt-16 pt-12 border-t border-border">
          <h2 className="text-2xl font-bold mb-6 text-balance">Recent Reviews</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-primary">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">
                  "Exceptional service! Our family has been using this service for 6 months and couldn't be happier.
                  Highly recommend to anyone looking for reliable care."
                </p>
                <p className="font-bold">Sarah M.</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
