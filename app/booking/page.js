"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { Suspense } from "react"
import { BookingForm } from "@/components/booking-form"

export default function BookingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 text-balance">Book Care Service</h1>

        <Suspense fallback={<div>Loading booking form...</div>}>
          <BookingForm />
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
