import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { AlertCircle, FileText, Lock } from "lucide-react"

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
                Empowering Citizens. Improving Cities.
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-balance">
                Report city issues like potholes, garbage, streetlight failures, and water leaks. Help authorities fix
                them faster.
              </p>
              <div className="flex flex-col md:flex-row gap-4 justify-center">
                <Link
                  href="/report"
                  className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 inline-block font-semibold"
                >
                  Report an Issue
                </Link>
                <Link
                  href="/complaints"
                  className="border-2 border-primary text-primary px-8 py-3 rounded-lg hover:bg-primary/5 transition-all inline-block font-semibold"
                >
                  View Complaints
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-foreground">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-card p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                  <AlertCircle size={24} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Report Issues</h3>
                <p className="text-muted-foreground">
                  Upload photos, describe the issue, and provide location. Help us understand what needs fixing.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-card p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <FileText size={24} className="text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Track Progress</h3>
                <p className="text-muted-foreground">
                  Monitor the status of reported issues in real-time. See when authorities are addressing them.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-card p-8 rounded-lg border border-border hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-4">
                  <Lock size={24} className="text-secondary" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Admin Control</h3>
                <p className="text-muted-foreground">
                  Authorities can assign, prioritize, and resolve issues efficiently through the secure dashboard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-card border-y border-border py-16 md:py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <p className="text-4xl font-bold text-primary mb-2">2,450+</p>
                <p className="text-muted-foreground">Issues Reported</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-accent mb-2">1,890+</p>
                <p className="text-muted-foreground">Issues Resolved</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-secondary mb-2">12</p>
                <p className="text-muted-foreground">Active Departments</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Make a Difference?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Start reporting issues today and help improve your city.
            </p>
            <Link
              href="/report"
              className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 font-semibold"
            >
              Report Your First Issue
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
