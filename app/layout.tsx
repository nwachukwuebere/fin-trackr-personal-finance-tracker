import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "FinTrackr - Smart Personal Finance Tracker",
  description: "Visualize, manage, and control your money with FinTrackr",
  icons: {
  icon: "/favicon.ico",
},
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`font-sans antialiased`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (localStorage.getItem('fintrackr_dark_mode') === 'true') {
                document.documentElement.classList.add('dark')
              }
            `,
          }}
        />
        {children}
      </body>
    </html>
  )
}
