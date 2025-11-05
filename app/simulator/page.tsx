"use client"

import { useState } from "react"
import { AlertTriangle, CheckCircle, AlertCircle } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

type RiskLevel = "Low" | "Medium" | "High"

interface Prediction {
  risk: RiskLevel
  confidence: number
  rainfall: number
  temperature: number
  waterQuality: number
}

export default function Simulator() {
  const [rainfall, setRainfall] = useState(150)
  const [temperature, setTemperature] = useState(28)
  const [waterQuality, setWaterQuality] = useState(50)
  const [prediction, setPrediction] = useState<Prediction | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const predictRisk = () => {
    setIsLoading(true)
    setTimeout(() => {
      let risk: RiskLevel = "Low"
      let confidence = 65

      if (rainfall > 200 && waterQuality < 50) {
        risk = "High"
        confidence = 92
      } else if ((rainfall > 150 && waterQuality < 60) || temperature > 32) {
        risk = "Medium"
        confidence = 78
      }

      setPrediction({ risk, confidence, rainfall, temperature, waterQuality })
      setIsLoading(false)
    }, 1000)
  }

  const getRiskConfig = (risk: RiskLevel) => {
    const configs: Record<RiskLevel, any> = {
      Low: {
        bg: "bg-green-50 dark:bg-green-900/30",
        border: "border-green-300 dark:border-green-700",
        text: "text-green-700 dark:text-green-300",
        icon: CheckCircle,
        badge: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
        recommendation: "Continue routine monitoring. No immediate action required.",
      },
      Medium: {
        bg: "bg-yellow-50 dark:bg-yellow-900/30",
        border: "border-yellow-300 dark:border-yellow-700",
        text: "text-yellow-700 dark:text-yellow-300",
        icon: AlertCircle,
        badge: "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
        recommendation: "Increase surveillance frequency. Prepare response measures.",
      },
      High: {
        bg: "bg-red-50 dark:bg-red-900/30",
        border: "border-red-300 dark:border-red-700",
        text: "text-red-700 dark:text-red-300",
        icon: AlertTriangle,
        badge: "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
        recommendation: "URGENT: Alert health authorities immediately. Implement containment protocols.",
      },
    }
    return configs[risk]
  }

  const config = prediction ? getRiskConfig(prediction.risk) : null
  const IconComponent = config ? config.icon : null

  return (
    <>
      <Navbar />
      <main className="py-12 px-6 sm:px-16">
        <div className="max-w-4xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-2">
              Outbreak Risk Simulator
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-8">
              Test different environmental scenarios to understand outbreak risk predictions
            </p>
          </div>

          <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-8">Environmental Parameters</h2>

            <div className="space-y-8">
              <div>
                <label className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-slate-900 dark:text-white">Rainfall</span>
                  <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
                    {rainfall} mm
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="300"
                  value={rainfall}
                  onChange={(e) => setRainfall(Number(e.target.value))}
                  className="w-full h-2 bg-blue-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-2">
                  <span>0 mm</span>
                  <span>300 mm</span>
                </div>
              </div>

              <div>
                <label className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-slate-900 dark:text-white">Temperature</span>
                  <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
                    {temperature}°C
                  </span>
                </label>
                <input
                  type="range"
                  min="15"
                  max="40"
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full h-2 bg-red-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-2">
                  <span>15°C</span>
                  <span>40°C</span>
                </div>
              </div>

              <div>
                <label className="flex items-center justify-between mb-3">
                  <span className="font-semibold text-slate-900 dark:text-white">Water Quality Index</span>
                  <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
                    {waterQuality}/100
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={waterQuality}
                  onChange={(e) => setWaterQuality(Number(e.target.value))}
                  className="w-full h-2 bg-teal-200 dark:bg-slate-600 rounded-lg appearance-none cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400 mt-2">
                  <span>Poor (0)</span>
                  <span>Excellent (100)</span>
                </div>
              </div>
            </div>

            <button
              onClick={predictRisk}
              disabled={isLoading}
              className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? "Analyzing..." : "Predict Risk"}
            </button>
          </div>

          {prediction && (
            <div
              className={`rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 ${config.bg} border-2 ${config.border} p-8`}
            >
              <div className="flex items-start gap-4 mb-6">
                {IconComponent && <IconComponent size={40} className={config.text} />}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className={`text-3xl font-bold ${config.text}`}>{prediction.risk} Risk</h3>
                    <span className={`px-4 py-1 rounded-full text-sm font-bold ${config.badge}`}>
                      {prediction.confidence}% confidence
                    </span>
                  </div>
                  <p className={`text-lg ${config.text}`}>{config.recommendation}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t-2 border-current opacity-40">
                <div>
                  <p className={`text-sm font-medium ${config.text}`}>Rainfall</p>
                  <p className={`text-2xl font-bold ${config.text}`}>{prediction.rainfall} mm</p>
                </div>
                <div>
                  <p className={`text-sm font-medium ${config.text}`}>Temperature</p>
                  <p className={`text-2xl font-bold ${config.text}`}>{prediction.temperature}°C</p>
                </div>
                <div>
                  <p className={`text-sm font-medium ${config.text}`}>Water Quality</p>
                  <p className={`text-2xl font-bold ${config.text}`}>{prediction.waterQuality}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
