// app/layout.js
import Footer from "../components/footer"
import Header from "../components/header"
import "./globals.css"
// import Header from "../components/Header" // আপনার কম্পোনেন্ট পাথ চেক করুন

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Header /> {/* শুধু এখানেই থাকবে */}
        <main>{children}</main>
        <Footer></Footer>
      </body>
    </html>
  )
}