"use client"

import {
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

interface DataItem {
  region: string
  rainfall: number
  temperature: number
  waterQuality: number
  diseaseCases: number
  predictedRisk: string
}

export function RainfallVsCasesChart({ data }: { data: DataItem[] }) {
  const chartData = data.slice(0, 15).map((item) => ({
    region: item.region.substring(0, 8),
    rainfall: item.rainfall,
    cases: item.diseaseCases,
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="region" tick={{ fontSize: 12 }} />
        <YAxis />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="rainfall" stroke="#3b82f6" name="Rainfall (mm)" strokeWidth={2} />
        <Line type="monotone" dataKey="cases" stroke="#ef4444" name="Disease Cases" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  )
}

export function RiskDistributionChart({ data }: { data: DataItem[] }) {
  const riskCounts = { Low: 0, Medium: 0, High: 0 }

  data.forEach((item) => {
    if (riskCounts[item.predictedRisk as keyof typeof riskCounts] !== undefined) {
      riskCounts[item.predictedRisk as keyof typeof riskCounts]++
    }
  })

  const chartData = [
    { name: "Low Risk", value: riskCounts.Low, fill: "#10b981" },
    { name: "Medium Risk", value: riskCounts.Medium, fill: "#f59e0b" },
    { name: "High Risk", value: riskCounts.High, fill: "#ef4444" },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, value }) => `${name}: ${value}`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fill} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}

export function HistoricalTrendChart() {
  const trendData = [
    { date: "Nov 1", risk: 8 },
    { date: "Nov 2", risk: 12 },
    { date: "Nov 3", risk: 15 },
    { date: "Nov 4", risk: 18 },
    { date: "Nov 5", risk: 22 },
  ]

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={trendData}>
        <defs>
          <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Area type="monotone" dataKey="risk" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRisk)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
