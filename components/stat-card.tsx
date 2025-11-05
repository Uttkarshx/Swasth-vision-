import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  icon: LucideIcon
  title: string
  value: string | number
  subtitle: string
  color: "blue" | "red" | "yellow" | "teal"
}

const colorClasses = {
  blue: "from-blue-500 to-blue-600",
  red: "from-red-500 to-red-600",
  yellow: "from-yellow-500 to-yellow-600",
  teal: "from-teal-500 to-teal-600",
}

export default function StatCard({ icon: Icon, title, value, subtitle, color }: StatCardProps) {
  return (
    <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-6 border border-blue-100 dark:border-slate-700">
      <div className="flex items-start justify-between mb-4">
        <div className={`bg-gradient-to-br ${colorClasses[color]} p-3 rounded-xl`}>
          <Icon size={24} className="text-white" />
        </div>
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{subtitle}</span>
      </div>
      <h3 className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500">
        {value}
      </p>
    </div>
  )
}
