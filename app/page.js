"use client"

// import Header from "@/components/header"
// import Footer from "@/components/footer"
import { useState } from "react"
import Link from "next/link"

export default function HomePage() {
  const [testimonials] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Parent",
      text: "Care.xyz made finding a reliable babysitter so easy. My kids absolutely love their caretaker!",
      rating: 5,
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Family Member",
      text: "The elderly care service for my mother is exceptional. Professional, caring, and dependable.",
      rating: 5,
    },
    {
      id: 3,
      name: "Emma Rodriguez",
      role: "Parent",
      text: "Best platform for booking childcare. The booking process is seamless and the background checks are thorough.",
      rating: 5,
    },
  ])

  const [services] = useState([
    {
      id: "baby-care",
      title: "Baby Care",
      description: "Professional babysitters for your little ones with first aid certification",
      hourlyRate: 15,
      icon: "👶",
      benefits: ["Safe & Certified", "24/7 Availability", "Trusted Caretakers"],
    },
    {
      id: "elderly-care",
      title: "Elderly Care",
      description: "Compassionate care for seniors with experience in health management",
      hourlyRate: 18,
      icon: "👴",
      benefits: ["Experienced Staff", "Health Monitoring", "Companionship"],
    },
    {
      id: "sick-care",
      title: "Sick People Care",
      description: "Specialized care for those recovering or managing chronic conditions",
      hourlyRate: 20,
      icon: "🏥",
      benefits: ["Medical Knowledge", "Patient Care", "Recovery Support"],
    },
  ])

  return (
    <div className="min-h-screen flex flex-col">
      {/* <Header /> */}

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/10 to-background py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Reliable Care Services for Your Family
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Find and hire trusted caretakers for babysitting, elderly care, or special care services. Making
              caregiving easy, secure, and accessible for everyone.
            </p>
            <Link
              href="/services"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              Browse Services
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">5,000+</div>
              <p className="text-muted-foreground">Active Caretakers</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50,000+</div>
              <p className="text-muted-foreground">Happy Families</p>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Background Checked</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-balance">Our Services</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="bg-card rounded-lg border border-border p-6 hover:shadow-lg transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <p className="text-2xl font-bold text-primary mb-6">${service.hourlyRate}/hr</p>
                <ul className="space-y-2 mb-6">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <span className="text-primary">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/service/${service.id}`}
                  className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-center font-semibold"
                >
                  Learn More
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-balance">Why Choose Care.xyz?</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Care.xyz is dedicated to making caregiving accessible and trustworthy. Every caretaker is thoroughly
                vetted and background-checked to ensure the highest standards of safety and professionalism.
              </p>
              <p>
                Our platform allows families to easily connect with qualified caregivers, manage bookings, track
                progress, and maintain peace of mind knowing their loved ones are in capable hands.
              </p>
              <p>
                With transparent pricing, flexible scheduling, and 24/7 customer support, we make finding the right care
                solution simple and stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-balance">What Our Families Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-card rounded-lg border border-border p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-primary text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">{testimonial.text}</p>
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-balance">Ready to Find Your Caretaker?</h2>
          <p className="text-lg mb-8 opacity-90 text-pretty">
            Join thousands of families already enjoying quality care services on Care.xyz
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/services"
              className="px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:bg-primary-foreground/90 transition font-semibold"
            >
              Browse Services
            </Link>
            <Link
              href="/signup"
              className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg hover:bg-primary-foreground/10 transition font-semibold"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  )
}
