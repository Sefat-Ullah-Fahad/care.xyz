"use client"

import Header from "@/components/header"
import Footer from "@/components/footer"
import { useState } from "react"

const initialCaretakers = [
  {
    id: 1,
    name: "Maria Johnson",
    service: "Baby Care",
    rating: 4.9,
    reviews: 45,
    verified: true,
    status: "Active",
    joinDate: "2024-01-15",
    totalJobs: 120,
  },
  {
    id: 2,
    name: "Ahmed Khan",
    service: "Elderly Care",
    rating: 4.8,
    reviews: 38,
    verified: true,
    status: "Active",
    joinDate: "2024-02-20",
    totalJobs: 95,
  },
  {
    id: 3,
    name: "Sarah Williams",
    service: "Baby Care",
    rating: 5.0,
    reviews: 52,
    verified: true,
    status: "Active",
    joinDate: "2024-03-10",
    totalJobs: 156,
  },
  {
    id: 4,
    name: "Dr. Hassan",
    service: "Sick Care",
    rating: 4.7,
    reviews: 28,
    verified: true,
    status: "Pending",
    joinDate: "2024-12-01",
    totalJobs: 35,
  },
]

const initialBookings = [
  {
    id: 101,
    userId: "user1",
    caretaker: "Maria Johnson",
    service: "Baby Care",
    date: "2025-01-15",
    status: "Confirmed",
    amount: 45,
  },
  {
    id: 102,
    userId: "user2",
    caretaker: "Ahmed Khan",
    service: "Elderly Care",
    date: "2025-01-16",
    status: "Pending",
    amount: 72,
  },
  {
    id: 103,
    userId: "user3",
    caretaker: "Sarah Williams",
    service: "Baby Care",
    date: "2025-01-17",
    status: "Confirmed",
    amount: 45,
  },
]

export default function AdminPage() {
  const [tab, setTab] = useState("dashboard")
  const [caretakers, setCaretakers] = useState(initialCaretakers)
  const [bookings, setBookings] = useState(initialBookings)
  const [showNewCaretakerForm, setShowNewCaretakerForm] = useState(false)
  const [newCaretaker, setNewCaretaker] = useState({
    name: "",
    service: "Baby Care",
    email: "",
    phone: "",
  })

  const handleVerifyCaretaker = (id) => {
    setCaretakers((prev) => prev.map((c) => (c.id === id ? { ...c, status: "Active", verified: true } : c)))
  }

  const handleApproveBooking = (id) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: "Confirmed" } : b)))
  }

  const handleAddCaretaker = (e) => {
    e.preventDefault()
    const caretaker = {
      id: Math.max(...caretakers.map((c) => c.id)) + 1,
      name: newCaretaker.name,
      service: newCaretaker.service,
      rating: 0,
      reviews: 0,
      verified: false,
      status: "Pending",
      joinDate: new Date().toISOString().split("T")[0],
      totalJobs: 0,
    }
    setCaretakers([...caretakers, caretaker])
    setShowNewCaretakerForm(false)
    setNewCaretaker({ name: "", service: "Baby Care", email: "", phone: "" })
  }

  const totalRevenue = bookings.filter((b) => b.status === "Confirmed").reduce((sum, b) => sum + b.amount, 0)
  const totalBookings = bookings.length
  const activeCaretakers = caretakers.filter((c) => c.status === "Active").length
  const pendingVerifications = caretakers.filter((c) => c.status === "Pending").length

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage caretakers, bookings, and platform operations</p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 border-b border-border overflow-x-auto pb-0">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "caretakers", label: "Caretakers" },
            { id: "bookings", label: "Bookings" },
            { id: "analytics", label: "Analytics" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-6 py-4 font-semibold border-b-2 transition whitespace-nowrap ${
                tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Dashboard Tab */}
        {tab === "dashboard" && (
          <div className="space-y-8">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-2">Total Revenue</p>
                <p className="text-3xl font-bold text-primary">${totalRevenue}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-2">Total Bookings</p>
                <p className="text-3xl font-bold">{totalBookings}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-2">Active Caretakers</p>
                <p className="text-3xl font-bold">{activeCaretakers}</p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <p className="text-muted-foreground text-sm mb-2">Pending Verifications</p>
                <p className="text-3xl font-bold text-yellow-600">{pendingVerifications}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Recent Bookings */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>
                <div className="space-y-3">
                  {bookings.slice(0, 5).map((booking) => (
                    <div key={booking.id} className="flex justify-between items-center p-3 bg-secondary/50 rounded">
                      <div>
                        <p className="font-semibold">{booking.service}</p>
                        <p className="text-sm text-muted-foreground">{booking.caretaker}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">${booking.amount}</p>
                        <span
                          className={`text-xs px-2 py-1 rounded font-semibold ${
                            booking.status === "Confirmed"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Top Caretakers */}
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Top Rated Caretakers</h2>
                <div className="space-y-3">
                  {caretakers
                    .sort((a, b) => b.rating - a.rating)
                    .slice(0, 5)
                    .map((caretaker) => (
                      <div key={caretaker.id} className="flex justify-between items-center p-3 bg-secondary/50 rounded">
                        <div>
                          <p className="font-semibold">{caretaker.name}</p>
                          <p className="text-sm text-muted-foreground">{caretaker.service}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">★ {caretaker.rating}</p>
                          <p className="text-xs text-muted-foreground">{caretaker.reviews} reviews</p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Caretakers Tab */}
        {tab === "caretakers" && (
          <div className="space-y-6">
            <button
              onClick={() => setShowNewCaretakerForm(!showNewCaretakerForm)}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold"
            >
              {showNewCaretakerForm ? "Cancel" : "Add New Caretaker"}
            </button>

            {showNewCaretakerForm && (
              <form onSubmit={handleAddCaretaker} className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-xl font-bold mb-4">Add New Caretaker</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={newCaretaker.name}
                    onChange={(e) => setNewCaretaker({ ...newCaretaker, name: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newCaretaker.email}
                    onChange={(e) => setNewCaretaker({ ...newCaretaker, email: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg"
                    required
                  />
                  <input
                    type="tel"
                    placeholder="Phone"
                    value={newCaretaker.phone}
                    onChange={(e) => setNewCaretaker({ ...newCaretaker, phone: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg"
                    required
                  />
                  <select
                    value={newCaretaker.service}
                    onChange={(e) => setNewCaretaker({ ...newCaretaker, service: e.target.value })}
                    className="w-full px-4 py-2 border border-border rounded-lg"
                  >
                    <option>Baby Care</option>
                    <option>Elderly Care</option>
                    <option>Sick Care</option>
                  </select>
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
                  >
                    Add Caretaker
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-4">
              {caretakers.map((caretaker) => (
                <div key={caretaker.id} className="bg-card border border-border rounded-lg p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{caretaker.name}</h3>
                      <p className="text-muted-foreground">{caretaker.service}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full font-semibold text-sm ${
                        caretaker.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {caretaker.status}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-muted-foreground text-sm">Rating</p>
                      <p className="text-lg font-bold">★ {caretaker.rating}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Reviews</p>
                      <p className="text-lg font-bold">{caretaker.reviews}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Total Jobs</p>
                      <p className="text-lg font-bold">{caretaker.totalJobs}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-sm">Joined</p>
                      <p className="text-lg font-bold">{caretaker.joinDate}</p>
                    </div>
                  </div>

                  {caretaker.status === "Pending" && (
                    <button
                      onClick={() => handleVerifyCaretaker(caretaker.id)}
                      className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 font-semibold"
                    >
                      Verify & Approve
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {tab === "bookings" && (
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-secondary border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left font-semibold">Booking ID</th>
                  <th className="px-6 py-3 text-left font-semibold">Caretaker</th>
                  <th className="px-6 py-3 text-left font-semibold">Service</th>
                  <th className="px-6 py-3 text-left font-semibold">Date</th>
                  <th className="px-6 py-3 text-left font-semibold">Amount</th>
                  <th className="px-6 py-3 text-left font-semibold">Status</th>
                  <th className="px-6 py-3 text-left font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-border hover:bg-secondary/50 transition">
                    <td className="px-6 py-4 font-semibold">#{booking.id}</td>
                    <td className="px-6 py-4">{booking.caretaker}</td>
                    <td className="px-6 py-4">{booking.service}</td>
                    <td className="px-6 py-4">{booking.date}</td>
                    <td className="px-6 py-4 font-bold text-primary">${booking.amount}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          booking.status === "Confirmed"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {booking.status === "Pending" && (
                        <button
                          onClick={() => handleApproveBooking(booking.id)}
                          className="text-primary hover:underline font-semibold text-sm"
                        >
                          Approve
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Analytics Tab */}
        {tab === "analytics" && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Service Distribution</h2>
              <div className="space-y-4">
                {["Baby Care", "Elderly Care", "Sick Care"].map((service, idx) => {
                  const count = caretakers.filter((c) => c.service === service).length
                  const percentage = Math.round((count / caretakers.length) * 100)
                  return (
                    <div key={service}>
                      <div className="flex justify-between mb-2">
                        <span className="font-semibold">{service}</span>
                        <span className="text-primary font-bold">{percentage}%</span>
                      </div>
                      <div className="w-full bg-secondary rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Monthly Revenue</h2>
              <div className="space-y-3">
                {[
                  { month: "January", revenue: 1250 },
                  { month: "February", revenue: 1850 },
                  { month: "March", revenue: 2100 },
                ].map((item) => (
                  <div key={item.month}>
                    <div className="flex justify-between mb-2">
                      <span className="font-semibold">{item.month}</span>
                      <span className="text-primary font-bold">${item.revenue}</span>
                    </div>
                    <div className="w-full bg-secondary rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${(item.revenue / 2500) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
