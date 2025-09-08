import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Melodia — Premium pianos for spaces that inspire.",
  description: "Crafted in Belgium, built to last—timeless instruments for discerning musicians.",
  generator: "v0.app",
  alternates: {
    canonical: "https://melodia.example/",
  },
  openGraph: {
    siteName: "Melodia",
    title: "Premium pianos for spaces that inspire. | Melodia",
    description: "Crafted in Belgium, built to last—timeless instruments for discerning musicians.",
    type: "website",
    url: "https://melodia.example/",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/opengraph-melodia.jpg-7vz2r3hxZA6woukGOmH115Fg7Piyjs.jpeg",
        alt: "Melodia premium pianos — timeless instruments, crafted in Belgium",
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_BE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Premium pianos for spaces that inspire. | Melodia",
    description: "Crafted in Belgium, built to last—timeless instruments for discerning musicians.",
    images: [
      {
        url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/opengraph-melodia.jpg-7vz2r3hxZA6woukGOmH115Fg7Piyjs.jpeg",
        alt: "Melodia premium pianos — timeless instruments, crafted in Belgium",
      },
    ],
    site: "@melodia",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="font-sans bg-neutral-50 text-neutral-900 overflow-x-hidden">{children}</body>
    </html>
  )
}
