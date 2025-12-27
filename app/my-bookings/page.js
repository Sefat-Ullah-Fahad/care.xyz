"use client"

// import Header from "@/components/header"
// import Footer from "@/components/footer"
import Link from "next/link"
import { useState, useEffect } from "react"

const mockBookings = [
  {
    id: 1,
    service: "Baby Care",
    serviceId: "baby-care",
    date: "2025-01-15",
    time: "14:00",
    duration: 3,
    caretaker: "Maria Johnson",
    location: "Gulshan, Dhaka",
    status: "Confirmed",
    cost: 45,
    rating: null,
  },
  {
    id: 2,
    service: "Elderly Care",
    serviceId: "elderly-care",
    date: "2025-01-10",
    time: "10:00",
    duration: 4,
    caretaker: "Ahmed Khan",
    location: "Dhanmondi, Dhaka",
    status: "Completed",
    cost: 72,
    rating: 5,
  },
  {
    id: 3,
    service: "Baby Care",
    serviceId: "baby-care",
    date: "2025-02-01",
    time: "09:00",
    duration: 2,
    caretaker: "Sarah Williams",
    location: "Banani, Dhaka",
    status: "Pending",
    cost: 30,
    rating: null,
  },
]

const getStatusColor = (status) => {
  switch (status) {
    case "Confirmed":
      return "bg-green-50 text-green-700 border-green-200"
    case "Pending":
      return "bg-yellow-50 text-yellow-700 border-yellow-200"
    case "Completed":
      return "bg-blue-50 text-blue-700 border-blue-200"
    case "Cancelled":
      return "bg-red-50 text-red-700 border-red-200"
    default:
      return "bg-gray-50 text-gray-700 border-gray-200"
  }
}

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([])
  const [user, setUser] = useState(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [ratingBookingId, setRatingBookingId] = useState(null)
  const [userRating, setUserRating] = useState(0)

  useEffect(() => {
    const userStr = localStorage.getItem("user")
    if (userStr) {
      setUser(JSON.parse(userStr))
    }
    setBookings(mockBookings)
  }, [])

  const handleCancelBooking = (id) => {
    setBookings((prev) => prev.map((booking) => (booking.id === id ? { ...booking, status: "Cancelled" } : booking)))
  }

  const handleSubmitRating = (id) => {
    setBookings((prev) => prev.map((booking) => (booking.id === id ? { ...booking, rating: userRating } : booking)))
    setRatingBookingId(null)
    setUserRating(0)
  }

  const filteredBookings =
    filterStatus === "all" ? bookings : bookings.filter((booking) => booking.status === filterStatus)

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col">
        
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Please log in to view your bookings</h1>
            <Link href="/login" className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg">
              Log In
            </Link>
          </div>
        </main>
        {/* <Footer /> */}
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      

      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Bookings</h1>
          <p className="text-muted-foreground">Welcome, {user.name}! Manage your care service bookings here.</p>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Total Bookings</p>
            <p className="text-3xl font-bold">{bookings.length}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Confirmed</p>
            <p className="text-3xl font-bold text-green-600">
              {bookings.filter((b) => b.status === "Confirmed").length}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Pending</p>
            <p className="text-3xl font-bold text-yellow-600">
              {bookings.filter((b) => b.status === "Pending").length}
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6">
            <p className="text-muted-foreground text-sm mb-2">Completed</p>
            <p className="text-3xl font-bold text-blue-600">
              {bookings.filter((b) => b.status === "Completed").length}
            </p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {["all", "Pending", "Confirmed", "Completed", "Cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition ${
                filterStatus === status
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {status === "all" ? "All Bookings" : status}
            </button>
          ))}
        </div>

        {/* Bookings List */}
        {filteredBookings.length === 0 ? (
          <div className="bg-card border border-border rounded-lg p-12 text-center">
            <p className="text-2xl font-semibold mb-2">No bookings found</p>
            <p className="text-muted-foreground mb-6">
              {filterStatus === "all"
                ? "You haven't booked any services yet."
                : `You don't have any ${filterStatus.toLowerCase()} bookings.`}
            </p>
            <Link href="/services" className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg">
              Browse Services
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition">
                <div className="grid md:grid-cols-4 gap-6">
                  {/* Booking Info */}
                  <div className="md:col-span-3">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-2">{booking.service}</h3>
                        <p className="text-sm text-muted-foreground mb-3">Caretaker: {booking.caretaker}</p>
                        <div className="space-y-1 text-sm">
                          <p>
                            <span className="text-muted-foreground">Date:</span> {booking.date}
                          </p>
                          <p>
                            <span className="text-muted-foreground">Time:</span> {booking.time} ({booking.duration}{" "}
                            hours)
                          </p>
                          <p>
                            <span className="text-muted-foreground">Location:</span> {booking.location}
                          </p>
                          <p>
                            <span className="font-semibold">Cost:</span> ${booking.cost}
                          </p>
                        </div>
                      </div>

                      <div>
                        <div
                          className={`inline-block px-4 py-2 rounded-full border font-semibold text-sm ${getStatusColor(booking.status)}`}
                        >
                          {booking.status}
                        </div>
                      </div>
                    </div>

                    {/* Rating Section */}
                    {booking.status === "Completed" && (
                      <div className="mt-4 pt-4 border-t border-border">
                        {booking.rating ? (
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Your rating:</span>
                            <div className="flex gap-1">
                              {[...Array(booking.rating)].map((_, i) => (
                                <span key={i} className="text-primary text-lg">
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : ratingBookingId === booking.id ? (
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-semibold">Rate this service:</span>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  key={star}
                                  onClick={() => setUserRating(star)}
                                  className={`text-2xl transition ${userRating >= star ? "text-primary" : "text-muted"}`}
                                >
                                  ★
                                </button>
                              ))}
                            </div>
                            <button
                              onClick={() => handleSubmitRating(booking.id)}
                              className="px-3 py-1 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90"
                            >
                              Submit
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setRatingBookingId(booking.id)}
                            className="text-sm text-primary hover:underline"
                          >
                            Rate this service
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col gap-2">
                    {booking.status === "Pending" || booking.status === "Confirmed" ? (
                      <>
                        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-sm">
                          View Details
                        </button>
                        <button
                          onClick={() => handleCancelBooking(booking.id)}
                          className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 transition font-semibold text-sm"
                        >
                          Cancel Booking
                        </button>
                      </>
                    ) : (
                      <>
                        <button className="px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition font-semibold text-sm">
                          View Details
                        </button>
                        <Link
                          href="/services"
                          className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold text-sm text-center"
                        >
                          Book Again
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* <Footer /> */}
    </div>
  )
}
