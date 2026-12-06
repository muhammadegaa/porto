import { Montserrat, Merriweather } from "next/font/google"
import { Analytics } from "@vercel/analytics/react"

import "@/styles/globals.css"
import { cn } from "@/lib/utils"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-serif",
  display: "swap",
})

export const metadata = {
  title: "Muhammad Ega · Product Manager",
  description:
    "Product manager for platforms, APIs and AI in production. Six years across product and engineering at IBM, Shopee, Mekari and Jaguar Land Rover.",
  keywords: "Product Manager, Technical Product Manager, AI Product Manager, Product Owner, Muhammad Ega",
  metadataBase: new URL("https://itsega.xyz"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://itsega.xyz",
    siteName: "Muhammad Ega",
    title: "Muhammad Ega · Product Manager",
    description:
      "Product manager for platforms, APIs and AI in production. Six years across product and engineering at IBM, Shopee, Mekari and Jaguar Land Rover.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Muhammad Ega · Product Manager",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Muhammad Ega · Product Manager",
    description:
      "Product manager in Manchester. Six years across product and engineering.",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          montserrat.variable,
          merriweather.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="relative flex min-h-screen flex-col">
            <SiteHeader />
            <main className="flex-1">{children}</main>
            <SiteFooter />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
