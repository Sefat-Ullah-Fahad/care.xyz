"use client"

import Link from "next/link"
import { useState } from "react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              C
            </div>
            <span className="font-bold text-lg hidden sm:inline">Care.xyz</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition">
              Home
            </Link>
            <Link href="/services" className="text-foreground hover:text-primary transition">
              Services
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition">
              About
            </Link>
            <Link href="/contact" className="text-foreground hover:text-primary transition">
              Contact
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                <Link href="/my-bookings" className="text-foreground hover:text-primary transition">
                  My Bookings
                </Link>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="px-4 py-2 text-foreground hover:text-primary transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="px-4 py-2 text-foreground hover:text-primary transition">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
            <Link href="/" className="block text-foreground hover:text-primary transition py-2">
              Home
            </Link>
            <Link href="/services" className="block text-foreground hover:text-primary transition py-2">
              Services
            </Link>
            <Link href="/about" className="block text-foreground hover:text-primary transition py-2">
              About
            </Link>
            <Link href="/contact" className="block text-foreground hover:text-primary transition py-2">
              Contact
            </Link>
            {isLoggedIn ? (
              <>
                <Link href="/my-bookings" className="block text-foreground hover:text-primary transition py-2">
                  My Bookings
                </Link>
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="w-full px-4 py-2 text-foreground hover:text-primary transition text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block text-foreground hover:text-primary transition py-2">
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="block w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-center"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </div>
    </header>
  )
}
