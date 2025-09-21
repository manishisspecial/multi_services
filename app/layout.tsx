import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MultiService Pro - One-Stop Solution for All Your Business Needs',
  description: 'Professional business services including HR, Accounting, Legal, Banking, IT & Tech, Marketing, Business Consulting, Printing, Insurance, Government/Tender, and Compliance services.',
  keywords: 'business services, HR, accounting, legal, banking, IT, marketing, consulting, printing, insurance, compliance',
  authors: [{ name: 'MultiService Pro' }],
  openGraph: {
    title: 'MultiService Pro - One-Stop Solution for All Your Business Needs',
    description: 'Professional business services for all your company needs',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MultiService Pro - One-Stop Solution for All Your Business Needs',
    description: 'Professional business services for all your company needs',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  )
}
