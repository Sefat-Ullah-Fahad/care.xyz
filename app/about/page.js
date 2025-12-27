"use client"

// import Header from "@/components/header"
// import Footer from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* <Header /> */}

      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">About Care.xyz</h1>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              At Care.xyz, our mission is to make caregiving easy, secure, and accessible for everyone. We believe that
              every family deserves access to reliable, trustworthy, and professional care services for their loved
              ones.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you need a babysitter for your children, elderly care for your parents, or special care for
              someone recovering from illness, Care.xyz connects you with vetted, qualified professionals.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold mb-3 text-primary">Trust</h3>
                <p className="text-muted-foreground text-sm">
                  Every caretaker is thoroughly background-checked and verified to ensure your family's safety.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold mb-3 text-primary">Quality</h3>
                <p className="text-muted-foreground text-sm">
                  We maintain the highest standards of professionalism and expertise in all our services.
                </p>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-bold mb-3 text-primary">Accessibility</h3>
                <p className="text-muted-foreground text-sm">
                  Our platform is designed to be easy to use and affordable for families of all backgrounds.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-4">How We Work</h2>
            <div className="space-y-4">
              {[
                {
                  num: "1",
                  title: "Search & Browse",
                  desc: "Browse our selection of qualified caretakers and services.",
                },
                {
                  num: "2",
                  title: "Book Service",
                  desc: "Select your preferred date, time, and duration. Complete the booking form.",
                },
                {
                  num: "3",
                  title: "Meet Your Caretaker",
                  desc: "Get matched with a qualified professional based on your needs.",
                },
                {
                  num: "4",
                  title: "Rate & Review",
                  desc: "After your service, leave a review to help other families.",
                },
              ].map((step) => (
                <div key={step.num} className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                    {step.num}
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">{step.title}</h3>
                    <p className="text-muted-foreground">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
            <div className="bg-card border border-border rounded-lg p-6">
              <p className="text-muted-foreground mb-6">
                Have questions? We'd love to hear from you. Contact us through any of these channels:
              </p>
              <div className="space-y-3">
                <p>
                  <span className="font-bold">Email:</span> support@care.xyz
                </p>
                <p>
                  <span className="font-bold">Phone:</span> +880-1600-123456
                </p>
                <p>
                  <span className="font-bold">Address:</span> Dhaka, Bangladesh
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* <Footer /> */}
    </div>
  )
}
