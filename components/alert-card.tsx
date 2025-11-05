import { AlertTriangle, CheckCircle, AlertCircle } from "lucide-react"

interface AlertCardProps {
  region: string
  risk: "Low" | "Medium" | "High"
  cases: number
  temperature: number
}

export default function AlertCard({ region, risk, cases, temperature }: AlertCardProps) {
  const riskConfig = {
    Low: {
      bg: "bg-green-50 dark:bg-green-900/30",
      text: "text-green-700 dark:text-green-300",
      border: "border-green-200 dark:border-green-700",
      icon: CheckCircle,
    },
    Medium: {
      bg: "bg-yellow-50 dark:bg-yellow-900/30",
      text: "text-yellow-700 dark:text-yellow-300",
      border: "border-yellow-200 dark:border-yellow-700",
      icon: AlertCircle,
    },
    High: {
      bg: "bg-red-50 dark:bg-red-900/30",
      text: "text-red-700 dark:text-red-300",
      border: "border-red-200 dark:border-red-700",
      icon: AlertTriangle,
    },
  }

  const config = riskConfig[risk]
  const IconComponent = config.icon

  return (
    <div className={`${config.bg} border ${config.border} rounded-xl p-4`}>
      <div className="flex items-start gap-3">
        <IconComponent size={20} className={config.text} />
        <div className="flex-1">
          <h4 className={`font-semibold ${config.text}`}>{region}</h4>
          <p className={`text-sm ${config.text} opacity-80`}>
            Risk Level: <span className="font-bold">{risk}</span>
          </p>
          <div className="flex gap-4 mt-2 text-sm">
            <span className={config.text}>Cases: {cases}</span>
            <span className={config.text}>Temp: {temperature}°C</span>
          </div>
        </div>
      </div>
    </div>
  )
}
