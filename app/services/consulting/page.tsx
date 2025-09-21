import { TrendingUp, CheckCircle } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const offerings = [
  'Strategic Business Planning',
  'Process Optimization & Improvement',
  'Market Analysis & Research',
  'Financial Planning & Analysis',
  'Operations Management',
  'Change Management',
  'Performance Improvement',
  'Risk Assessment & Management',
  'Technology Integration',
  'Growth Strategy Development'
]

const benefits = [
  'Expert business guidance',
  'Improved operational efficiency',
  'Strategic growth planning',
  'Risk mitigation',
  'Cost optimization',
  'Competitive advantage'
]

export const metadata = {
  title: 'Business Consulting Services - MultiService Pro',
  description: 'Professional business consulting services including strategic planning, process optimization, and growth strategy development.',
}

export default function ConsultingServicePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                <TrendingUp className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Business Consulting
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Strategic business consulting to help you optimize operations, improve performance, and achieve sustainable growth.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#request-service" className="btn-primary">
                  Request Consulting Service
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
              <ServiceRequestForm selectedService="Business Consulting" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Strategic Business Solutions
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12 text-center">
              Our consulting services provide expert guidance to help your business reach its full potential.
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
                  Why Choose Our Consulting Services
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
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let us provide the strategic guidance and expertise your business needs to achieve sustainable growth.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Request Consulting Service
              </h3>
              <ServiceRequestForm selectedService="Business Consulting" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
