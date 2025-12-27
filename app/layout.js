import "./globals.css"

export const metadata = {
  title: "Care.xyz - Reliable Care Services",
  description: "Find and hire trusted caretakers for babysitting, elderly care, and special care services",
    generator: 'v0.app'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
