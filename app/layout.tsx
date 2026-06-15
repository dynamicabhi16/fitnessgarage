import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navigation from "@/components/navigation"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "The Fitness Garage - Transform Your Body, Elevate Your Mind",
  description: "Premium fitness center in Haridwar with expert trainers, modern equipment, and diverse programs.",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-slate-950 text-white`}>
        <Navigation />
        {children}
      </body>
    </html>
  )
}
