import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function About() {
  return (
    <>
      <Navbar />
      <main className="py-12 px-6 sm:px-16">
        <div className="max-w-7xl mx-auto">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-teal-500 mb-2">
              About Swasth-Vision
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-12">
              Empowering India through predictive healthcare and surveillance
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">The Problem</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  Water-borne diseases remain a significant public health challenge in India, claiming thousands of
                  lives annually. Traditional reactive approaches wait for disease outbreaks before implementing
                  interventions.
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Early detection and prevention are critical to breaking the cycle of preventable illness. We need
                  smarter, data-driven solutions that can predict risks before they become crises.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Solution</h2>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  Swasth-Vision combines environmental monitoring, health data analytics, and artificial intelligence to
                  predict water-borne disease outbreaks with high accuracy.
                </p>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  By identifying high-risk regions before outbreaks occur, health authorities can implement targeted
                  interventions, allocate resources efficiently, and ultimately prevent disease spread and save lives.
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Impact</h2>
                <ul className="space-y-3">
                  {[
                    "Monitor 25+ regions across India in real-time",
                    "Predict outbreak risks with 94% accuracy",
                    "Enable rapid response in under 5 minutes",
                    "Support evidence-based decision-making",
                    "Reduce disease spread through early intervention",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-600 dark:text-slate-400">
                      <span className="text-teal-500 font-bold text-lg">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-900/20 dark:to-teal-900/20 p-8 border border-blue-200 dark:border-slate-700">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Our Mission</h3>
                <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed italic">
                  "To leverage advanced technology and data science for proactive public health surveillance, empowering
                  India to predict, prevent, and manage water-borne disease outbreaks, ultimately saving lives and
                  protecting communities."
                </p>
              </div>

              <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Tech Stack</h3>
                <div className="space-y-4">
                  {[
                    { name: "Frontend Framework", value: "Next.js 15" },
                    { name: "Styling", value: "Tailwind CSS" },
                    { name: "Charts & Data", value: "Recharts" },
                    { name: "UI Components", value: "shadcn/ui" },
                    { name: "Icons", value: "Lucide React" },
                    { name: "Deployment", value: "Vercel" },
                  ].map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{item.name}</span>
                      <span className="font-semibold text-slate-900 dark:text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-800 p-8 border border-blue-100 dark:border-slate-700">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Key Features</h3>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {[
                    "Real-time data visualization",
                    "Interactive data tables with sorting",
                    "Outbreak prediction simulator",
                    "Chart-based trend analysis",
                    "Dark mode support",
                    "Mobile-responsive design",
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-teal-500">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="p-8 bg-gradient-to-r from-blue-600 to-teal-500 rounded-2xl text-white">
            <h2 className="text-3xl font-bold mb-4">Join Us in This Mission</h2>
            <p className="text-lg opacity-90 leading-relaxed">
              Swasth-Vision is built on the principle that technology, combined with public health expertise, can create
              meaningful change. Together, we can build a healthier, more resilient India.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
