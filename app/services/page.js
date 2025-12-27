"use client"

// import Header from "@/components/header"
import Footer from "@/components/footer"
import Link from "next/link"
import { useState } from "react"

export default function ServicesPage() {
  const [services] = useState([
    {
      id: "baby-care",
      title: "Baby Care",
      description: "Professional babysitters for your little ones with first aid certification",
      hourlyRate: 15,
      icon: "👶",
      rating: 4.8,
      reviews: 342,
      specialists: 245,
    },
    {
      id: "elderly-care",
      title: "Elderly Care",
      description: "Compassionate care for seniors with experience in health management",
      hourlyRate: 18,
      icon: "👴",
      rating: 4.9,
      reviews: 289,
      specialists: 178,
    },
    {
      id: "sick-care",
      title: "Sick People Care",
      description: "Specialized care for those recovering or managing chronic conditions",
      hourlyRate: 20,
      icon: "🏥",
      rating: 4.7,
      reviews: 156,
      specialists: 112,
    },
  ])

  return (
    <div className="min-h-screen flex flex-col">
      {/* <Header /> */}

      <main className="flex-1 container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-balance">Our Services</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition"
            >
              <div className="p-6">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h2 className="text-2xl font-bold mb-2">{service.title}</h2>
                <p className="text-muted-foreground mb-6">{service.description}</p>

                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hourly Rate</span>
                    <span className="font-bold text-primary">${service.hourlyRate}/hr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rating</span>
                    <span className="font-bold">★ {service.rating}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Reviews</span>
                    <span className="font-bold">{service.reviews}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Specialists</span>
                    <span className="font-bold">{service.specialists}</span>
                  </div>
                </div>

                <Link
                  href={`/service/${service.id}`}
                  className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-center font-semibold block"
                >
                  View Details & Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* <Footer /> */}
    </div>
  )
}
