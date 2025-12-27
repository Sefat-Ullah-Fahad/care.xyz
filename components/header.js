// "use client"

// import Link from "next/link"
// import { useState } from "react"

// export default function Header() {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
//   const [isLoggedIn, setIsLoggedIn] = useState(false)

//   return (
//     <header className="sticky top-0 z-50 bg-white border-b border-border">
//       <div className="container mx-auto px-4 py-4">
//         <div className="flex items-center justify-between">
//           <Link href="/" className="flex items-center gap-2">
//             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
//               C
//             </div>
//             <span className="font-bold text-lg hidden sm:inline">Care.xyz</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <nav className="hidden md:flex items-center gap-8">
//             <Link href="/" className="text-foreground hover:text-primary transition">
//               Home
//             </Link>
//             <Link href="/services" className="text-foreground hover:text-primary transition">
//               Services
//             </Link>
//             <Link href="/about" className="text-foreground hover:text-primary transition">
//               About
//             </Link>
//             <Link href="/contact" className="text-foreground hover:text-primary transition">
//               Contact
//             </Link>
//           </nav>

//           {/* Auth Buttons */}
//           <div className="hidden md:flex items-center gap-4">
//             {isLoggedIn ? (
//               <>
//                 <Link href="/my-bookings" className="text-foreground hover:text-primary transition">
//                   My Bookings
//                 </Link>
//                 <button
//                   onClick={() => setIsLoggedIn(false)}
//                   className="px-4 py-2 text-foreground hover:text-primary transition"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link href="/login" className="px-4 py-2 text-foreground hover:text-primary transition">
//                   Login
//                 </Link>
//                 <Link
//                   href="/signup"
//                   className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition"
//                 >
//                   Sign Up
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2">
//             <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//             </svg>
//           </button>
//         </div>

//         {/* Mobile Navigation */}
//         {mobileMenuOpen && (
//           <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-border pt-4">
//             <Link href="/" className="block text-foreground hover:text-primary transition py-2">
//               Home
//             </Link>
//             <Link href="/services" className="block text-foreground hover:text-primary transition py-2">
//               Services
//             </Link>
//             <Link href="/about" className="block text-foreground hover:text-primary transition py-2">
//               About
//             </Link>
//             <Link href="/contact" className="block text-foreground hover:text-primary transition py-2">
//               Contact
//             </Link>
//             {isLoggedIn ? (
//               <>
//                 <Link href="/my-bookings" className="block text-foreground hover:text-primary transition py-2">
//                   My Bookings
//                 </Link>
//                 <button
//                   onClick={() => setIsLoggedIn(false)}
//                   className="w-full px-4 py-2 text-foreground hover:text-primary transition text-left"
//                 >
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link href="/login" className="block text-foreground hover:text-primary transition py-2">
//                   Login
//                 </Link>
//                 <Link
//                   href="/signup"
//                   className="block w-full px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition text-center"
//                 >
//                   Sign Up
//                 </Link>
//               </>
//             )}
//           </nav>
//         )}
//       </div>
//     </header>
//   )
// }

"use client"

import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import LoginButton from "./LoginButton"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(true) // demo login

  const user = {
    name: "User",
    avatar: "https://i.pravatar.cc/40",
  }

  const pathname = usePathname()

  const navClass = (path) =>
    pathname === path
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1 transition-all duration-300"
      : "text-gray-700 hover:text-blue-600 transition-all duration-300"

  const mobileNavClass = (path) =>
    pathname === path
      ? "text-blue-600 font-semibold"
      : "text-gray-700 hover:text-blue-600 transition"

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              C
            </div>
            <span className="font-bold text-lg hidden sm:inline text-gray-900">Care.xyz</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className={navClass("/")}>Home</Link>
            <Link href="/services" className={navClass("/services")}>Services</Link>
            <Link href="/about" className={navClass("/about")}>About</Link>
            <Link href="/contact" className={navClass("/contact")}>Contact</Link>
            {isLoggedIn && (
              <Link href="/my-bookings" className={navClass("/my-bookings")}>My Bookings</Link>
            )}
          </nav>

          {/* Profile / Auth (Desktop) */}
          <div className="hidden md:flex items-center gap-4 relative">
            {isLoggedIn ? (
              <div className="relative">
                <img
                  src={user.avatar}
                  alt="User"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="w-9 h-9 rounded-full border border-blue-200 cursor-pointer hover:ring-2 hover:ring-blue-100 transition-all"
                />
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-100 rounded-lg shadow-lg z-50 py-1">
                    <button
                      onClick={() => {
                        setIsLoggedIn(false)
                        setProfileOpen(false)
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-4">
                {/* <Link href="/login" className="text-gray-700 hover:text-blue-600 font-medium">Login</Link> */}
                <LoginButton></LoginButton>
                <Link
                  href="/register"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button & Avatar Toggle */}
          <div className="flex md:hidden items-center gap-3">
             {/* মোবাইলে লগইন থাকলে সরাসরি প্রোফাইল দেখাবে */}
             {isLoggedIn && (
               <img
                 src={user.avatar}
                 alt="User"
                 className="w-8 h-8 rounded-full border border-blue-200"
               />
             )}
             <button
               onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
               className="p-2 text-gray-600"
             >
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
               </svg>
             </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 space-y-3 border-t border-gray-100 pt-4">
            {/* প্রোফাইল ইনফো (লগইন থাকলে মোবাইলে মেনুর ভেতরেও দেখাবে) */}
            {isLoggedIn && (
              <div className="flex items-center gap-3 px-2 mb-4 bg-blue-50 p-3 rounded-lg">
                <img src={user.avatar} alt="User" className="w-10 h-10 rounded-full border border-blue-200" />
                <div>
                  <p className="font-semibold text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-500">Care.xyz Member</p>
                </div>
              </div>
            )}

            <Link href="/" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${mobileNavClass("/")}`}>Home</Link>
            <Link href="/services" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${mobileNavClass("/services")}`}>Services</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${mobileNavClass("/about")}`}>About</Link>
            <Link href="/contact" onClick={() => setMobileMenuOpen(false)} className={`block py-2 ${mobileNavClass("/contact")}`}>Contact</Link>

            {isLoggedIn && (
              <Link
                href="/my-bookings"
                className={`block py-2 ${mobileNavClass("/my-bookings")}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                My Bookings
              </Link>
            )}

            <div className="pt-4 border-t border-gray-100">
              {isLoggedIn ? (
                <button
                  onClick={() => {
                    setIsLoggedIn(false)
                    setMobileMenuOpen(false)
                  }}
                  className="w-full text-left px-2 py-2 text-red-600 font-medium hover:bg-red-50 rounded-lg transition"
                >
                  Logout
                </button>
              ) : (
                <div className="space-y-3">
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className={`block py-2 text-center border border-gray-200 rounded-lg ${mobileNavClass("/login")}`}>Login</Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full px-6 py-3 bg-blue-600 text-white rounded-lg text-center font-bold"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
