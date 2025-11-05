"use client"

import { useState } from "react"

interface DataRow {
  region: string
  rainfall: number
  temperature: number
  waterQuality: number
  diseaseCases: number
  predictedRisk: string
}

interface RiskTableProps {
  data: DataRow[]
}

export default function RiskTable({ data }: RiskTableProps) {
  const [sortBy, setSortBy] = useState<string>("region")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")

  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-slate-600 dark:text-slate-400">No data available</div>
  }

  const sorted = [...data].sort((a, b) => {
    let valA = a[sortBy as keyof DataRow]
    let valB = b[sortBy as keyof DataRow]

    if (typeof valA === "string") {
      valA = valA.toLowerCase()
      valB = (valB as string).toLowerCase()
    }

    return sortOrder === "asc" ? (valA > valB ? 1 : -1) : valA < valB ? 1 : -1
  })

  const getRiskBadgeColor = (risk: string) => {
    const colors: Record<string, string> = {
      Low: "bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200",
      Medium: "bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200",
      High: "bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200",
    }
    return colors[risk] || "bg-gray-100"
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-blue-200 dark:border-slate-700">
            {["Region", "Rainfall", "Temp", "Water Quality", "Cases", "Risk"].map((header) => (
              <th
                key={header}
                onClick={() => {
                  setSortBy(header.toLowerCase().replace(" ", ""))
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }}
                className="px-4 py-3 text-left font-semibold text-slate-700 dark:text-slate-300 cursor-pointer hover:bg-blue-50 dark:hover:bg-slate-700/50"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, idx) => (
            <tr
              key={idx}
              className="border-b border-blue-100 dark:border-slate-700 hover:bg-blue-50 dark:hover:bg-slate-700/30 transition-colors"
            >
              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{row.region}</td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.rainfall} mm</td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.temperature}°C</td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.waterQuality}/100</td>
              <td className="px-4 py-3 text-slate-600 dark:text-slate-400">{row.diseaseCases}</td>
              <td className="px-4 py-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskBadgeColor(row.predictedRisk)}`}
                >
                  {row.predictedRisk}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
