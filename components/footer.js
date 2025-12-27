export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-4">Care.xyz</h3>
            <p className="text-sm opacity-90">Making caregiving easy, secure, and accessible for everyone.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/" className="hover:opacity-80 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/services" className="hover:opacity-80 transition">
                  Services
                </a>
              </li>
              <li>
                <a href="/about" className="hover:opacity-80 transition">
                  About
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/service/baby-care" className="hover:opacity-80 transition">
                  Baby Care
                </a>
              </li>
              <li>
                <a href="/service/elderly-care" className="hover:opacity-80 transition">
                  Elderly Care
                </a>
              </li>
              <li>
                <a href="/service/sick-care" className="hover:opacity-80 transition">
                  Sick Care
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="hover:opacity-80 transition">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:opacity-80 transition">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 Care.xyz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
