import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Swasth-Vision - AI Health Surveillance for India",
  description: "Predicting water-borne disease outbreaks before they occur through AI-driven health surveillance.",
  keywords: "health surveillance, disease outbreak prediction, public health, India, AI, machine learning",
  openGraph: {
    title: "Swasth-Vision - Predictive Health Surveillance",
    description: "AI-powered early warning system for water-borne disease outbreaks in India",
    type: "website",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gradient-to-br from-blue-50 to-teal-50 dark:from-slate-900 dark:to-slate-800`}
      >
        {children}
      </body>
    </html>
  )
}
