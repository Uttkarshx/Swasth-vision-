"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { TrendingUp, AlertTriangle, Heart } from "lucide-react"
import StatCard from "@/components/stat-card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

interface DataItem {
  region: string
  diseaseCases: number
  predictedRisk: string
}

export default function Home() {
  const [data, setData] = useState<DataItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/mockdata.json")
      .then((res) => res.json())
      .then((json) => {
        setData(json.data)
        setLoading(false)
      })
      .catch((err) => {
        console.error("Error loading data:", err)
        setLoading(false)
      })
  }, [])

  const totalRegions = new Set(data.map((d) => d.region)).size
  const activeAlerts = data.filter((d) => d.predictedRisk === "High").length
  const totalCases = data.reduce((sum, d) => sum + d.diseaseCases, 0)

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <section className="relative py-20 px-6 sm:px-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/40 to-teal-100/40 dark:from-blue-900/20 dark:to-teal-900/20 rounded-3xl blur-3xl" />

          <div className="relative max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
                Predicting Outbreaks Before They Strike
              </h1>
              <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
                AI-Driven Health Surveillance for India's Future
              </p>

              <div className="flex gap-4 justify-center flex-wrap">
                <Link
                  href="/dashboard"
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-xl font-semibold hover:shadow-xl transition-all transform hover:scale-105"
                >
                  View Dashboard
                </Link>
                <a
                  href="#features"
                  className="px-8 py-4 border-2 border-blue-600 dark:border-teal-400 text-blue-600 dark:text-teal-400 rounded-xl font-semibold hover:bg-blue-50 dark:hover:bg-slate-700/50 transition-all"
                >
                  Learn More
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
              <StatCard
                icon={TrendingUp}
                title="Regions Monitored"
                value={totalRegions}
                subtitle="Active Coverage"
                color="blue"
              />
              <StatCard
                icon={AlertTriangle}
                title="Active Alerts"
                value={activeAlerts}
                subtitle="High Risk"
                color="red"
              />
              <StatCard icon={Heart} title="Impact Focus" value={totalCases} subtitle="Cases Tracked" color="teal" />
            </div>
          </div>
        </section>

        <section id="features" className="py-20 px-6 sm:px-16 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-4xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-16">
              How It Works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Real-Time Monitoring",
                  description: "Continuous collection of environmental data from monitoring stations across regions.",
                  icon: "📊",
                },
                {
                  title: "AI-Powered Analysis",
                  description: "Machine learning models analyze patterns to predict outbreak risks.",
                  icon: "🤖",
                },
                {
                  title: "Instant Alerts",
                  description: "Rapid notification system alerts health officials about high-risk regions.",
                  icon: "🚨",
                },
              ].map((feature, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 text-center border border-blue-100 dark:border-slate-700"
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 px-6 sm:px-16 bg-gradient-to-r from-blue-600 to-teal-500 text-white">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Protect India's Health?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Explore the dashboard to see real-time outbreak predictions and historical trends.
            </p>
            <Link
              href="/dashboard"
              className="inline-block px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-xl transition-all transform hover:scale-105"
            >
              Start Exploring
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
