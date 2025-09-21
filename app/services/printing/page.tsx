import { Printer, CheckCircle } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const offerings = [
  'Business Cards & Stationery',
  'Marketing Materials & Brochures',
  'Document Printing & Binding',
  'Banner & Signage Design',
  'Promotional Products',
  'Large Format Printing',
  'Digital Printing Services',
  'Graphic Design Services',
  'Packaging & Labels',
  'Photocopying & Scanning'
]

const benefits = [
  'High-quality printing',
  'Fast turnaround times',
  'Competitive pricing',
  'Professional design services',
  'Bulk order discounts',
  'Convenient online ordering'
]

export const metadata = {
  title: 'Printing Services - MultiService Pro',
  description: 'Professional printing services including business cards, marketing materials, documents, and promotional products.',
}

export default function PrintingServicePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                <Printer className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Printing Services
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Professional printing solutions for all your business needs, from business cards to large format materials.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#request-service" className="btn-primary">
                  Request Printing Service
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Get Quote
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Quick Service Request
              </h3>
              <ServiceRequestForm selectedService="Printing" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Complete Printing Solutions
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12 text-center">
              High-quality printing services to help your business make a professional impression.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  What We Offer
                </h3>
                <ul className="space-y-4">
                  {offerings.map((offering, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                  Why Choose Our Printing Services
                </h3>
                <ul className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="h-6 w-6 text-primary-600 mr-3 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="request-service" className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Print Your Materials?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let us help you create professional printed materials that represent your business perfectly.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Request Printing Service
              </h3>
              <ServiceRequestForm selectedService="Printing" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
