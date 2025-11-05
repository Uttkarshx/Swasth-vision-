"use client"

import { useEffect, useState } from "react"
import { RainfallVsCasesChart, RiskDistributionChart, HistoricalTrendChart } from "@/components/chart-component"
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

export default function Visuals() {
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
            <p className="text-slate-600 dark:text-slate-400">Loading visualizations...</p>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="py-12 px-6 sm:px-16">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-2">
              Data Visualizations
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Comprehensive analysis of environmental and health data patterns
            </p>
          </div>

          <div className="space-y-8">
            <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Rainfall vs Disease Cases</h2>
              <RainfallVsCasesChart data={data} />
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
                Correlation between rainfall patterns and disease case distribution. Higher rainfall typically
                correlates with increased contamination risk.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Risk Distribution</h2>
                <RiskDistributionChart data={data} />
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
                  Breakdown of monitoring regions by predicted risk levels: Low, Medium, and High.
                </p>
              </div>

              <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Historical Trends</h2>
                <HistoricalTrendChart />
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-4">
                  5-day trend showing the evolution of high-risk regions over time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
