import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const stages = [
  {
    id: 1,
    title: "Data Collection",
    description: "Rainfall, temperature, water quality, and case data from monitoring stations",
  },
  {
    id: 2,
    title: "Processing",
    description: "Data validation, cleaning, and normalization for analysis",
  },
  {
    id: 3,
    title: "ML Prediction",
    description: "AI models predict outbreak risk based on environmental patterns",
  },
  {
    id: 4,
    title: "Dashboard",
    description: "Real-time visualization of predictions and trends",
  },
  {
    id: 5,
    title: "Alerts",
    description: "Automated notifications to health authorities",
  },
]

export default function Workflow() {
  return (
    <>
      <Navbar />
      <main className="py-12 px-6 sm:px-16">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-2">
              System Workflow
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-12">
              Understanding the complete data pipeline from collection to action
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
            {stages.map((stage) => (
              <div key={stage.id} className="text-center">
                <div className="bg-gradient-to-br from-blue-600 to-teal-500 w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  {stage.id}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">{stage.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{stage.description}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">1. Data Collection</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Environmental sensors and health reporting systems continuously collect data on rainfall, temperature,
                water quality indices, and reported disease cases from monitoring stations across all tracked regions.
              </p>
            </div>

            <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">2. Data Processing</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Raw data undergoes validation, cleansing, and normalization. Quality checks ensure accuracy and
                consistency. Data is then aggregated and prepared for machine learning algorithms.
              </p>
            </div>

            <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">3. ML Prediction</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Trained machine learning models analyze processed data to identify patterns and predict outbreak risks.
                Models are continuously updated with new training data for improved accuracy.
              </p>
            </div>

            <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">4. Dashboard & 5. Alerts</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Predictions are visualized through interactive dashboards. When high-risk regions are identified,
                automated alerts are triggered to health authorities enabling rapid response.
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
