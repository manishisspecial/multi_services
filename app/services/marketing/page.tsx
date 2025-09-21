import { Megaphone, CheckCircle } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const offerings = [
  'Digital Marketing Strategy',
  'Social Media Management',
  'Search Engine Optimization (SEO)',
  'Content Creation & Marketing',
  'Email Marketing Campaigns',
  'Pay-Per-Click (PPC) Advertising',
  'Brand Development & Design',
  'Website Design & Development',
  'Marketing Analytics & Reporting',
  'Lead Generation & Nurturing'
]

const benefits = [
  'Increased brand visibility',
  'Higher lead generation',
  'Better customer engagement',
  'Measurable marketing ROI',
  'Professional brand image',
  'Competitive advantage'
]

export const metadata = {
  title: 'Marketing Services - MultiService Pro',
  description: 'Comprehensive marketing services including digital marketing, SEO, social media, content creation, and brand development.',
}

export default function MarketingServicePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                <Megaphone className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Marketing Services
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Strategic marketing solutions to boost your brand visibility, generate leads, and drive business growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#request-service" className="btn-primary">
                  Request Marketing Service
                </Link>
                <Link href="/contact" className="btn-secondary">
                  Get Consultation
                </Link>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Quick Service Request
              </h3>
              <ServiceRequestForm selectedService="Marketing" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Complete Marketing Solutions
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12 text-center">
              Our marketing services help you reach your target audience and achieve your business goals.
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
                  Why Choose Our Marketing Services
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
              Ready to Grow Your Business?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let us help you create a powerful marketing strategy that drives results and grows your business.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Request Marketing Service
              </h3>
              <ServiceRequestForm selectedService="Marketing" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
