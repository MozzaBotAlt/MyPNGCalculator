import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "PNG MRSM — Perancangan Akademik",
  description: "Kalkulator PNG dan halaman master ambang gred untuk pelajar serta guru MRSM Malaysia.",
}

export const viewport: Viewport = {
  themeColor: "#0b1110",
  colorScheme: "dark",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ms"
      className={`${geistSans.variable} ${geistMono.variable} h-full bg-background antialiased`}
    >
      <head>
        <meta
          name="google-site-verification"
          content="yqoyzORPi0YRQocuIrPFUIOdTX_tOBnyasipgChQVjE"
        />
      </head>
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
