"use client"

import { useEffect, useState } from "react"
import { Cloud, Thermometer, AlertTriangle, TrendingUp } from "lucide-react"
import StatCard from "@/components/stat-card"
import RiskTable from "@/components/risk-table"
import AlertCard from "@/components/alert-card"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

interface DataItem {
  region: string
  rainfall: number
  temperature: number
  waterQuality: number
  diseaseCases: number
  predictedRisk: string
}

export default function Dashboard() {
  const [data, setData] = useState<DataItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/mockdata.json")
      .then((res) => res.json())
      .then((json) => {
        setData(json.data || [])
        setLoading(false)
      })
      .catch((err) => {
        console.error("Error loading data:", err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center py-20 px-6">
          <div className="text-center">
            <div className="inline-block w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4" />
            <p className="text-slate-600 dark:text-slate-400">Loading dashboard data...</p>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  const avgRainfall = Math.round(data.reduce((sum, d) => sum + d.rainfall, 0) / (data.length || 1))
  const avgTemp = Math.round(data.reduce((sum, d) => sum + d.temperature, 0) / (data.length || 1))
  const totalCases = data.reduce((sum, d) => sum + d.diseaseCases, 0)
  const highRiskCount = data.filter((d) => d.predictedRisk === "High").length
  const highRiskRegions = data.filter((d) => d.predictedRisk === "High").sort((a, b) => b.diseaseCases - a.diseaseCases)

  return (
    <>
      <Navbar />
      <main className="py-12 px-6 sm:px-16">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-2">
              Health Surveillance Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Real-time monitoring of water-borne disease outbreak risks across India
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard icon={Cloud} title="Avg Rainfall" value={`${avgRainfall}mm`} subtitle="Current" color="blue" />
            <StatCard
              icon={Thermometer}
              title="Avg Temperature"
              value={`${avgTemp}°C`}
              subtitle="Current"
              color="red"
            />
            <StatCard icon={AlertTriangle} title="Total Cases" value={totalCases} subtitle="Tracked" color="yellow" />
            <StatCard icon={TrendingUp} title="High Risk Areas" value={highRiskCount} subtitle="Regions" color="red" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-6 border border-blue-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Region Data</h2>
                <RiskTable data={data} />
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">High Risk Alerts</h2>
              {highRiskRegions.slice(0, 5).map((region) => (
                <AlertCard
                  key={region.region}
                  region={region.region}
                  risk={region.predictedRisk as "Low" | "Medium" | "High"}
                  cases={region.diseaseCases}
                  temperature={region.temperature}
                />
              ))}
              {highRiskRegions.length === 0 && (
                <div className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-700 rounded-xl p-4 text-center">
                  <p className="text-green-700 dark:text-green-300 font-medium">No high-risk regions detected</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
