import { FileText, CheckCircle } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const offerings = [
  'Regulatory Compliance Management',
  'Government Tender Applications',
  'Documentation & Filing',
  'Audit Preparation & Support',
  'License & Permit Applications',
  'Policy Development & Implementation',
  'Compliance Training & Education',
  'Risk Assessment & Mitigation',
  'Legal Documentation Review',
  'Regulatory Updates & Monitoring'
]

const benefits = [
  'Full compliance assurance',
  'Reduced regulatory risks',
  'Expert guidance',
  'Time-saving solutions',
  'Cost-effective compliance',
  'Peace of mind'
]

export const metadata = {
  title: 'Compliance Services - MultiService Pro',
  description: 'Professional compliance services including regulatory compliance, government tenders, documentation, and audit support.',
}

export default function ComplianceServicePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                <FileText className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Compliance Services
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Comprehensive compliance solutions to ensure your business meets all regulatory requirements and government standards.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#request-service" className="btn-primary">
                  Request Compliance Service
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
              <ServiceRequestForm selectedService="Compliance" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Complete Compliance Solutions
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12 text-center">
              Our compliance services ensure your business operates within all legal and regulatory frameworks.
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
                  Why Choose Our Compliance Services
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
              Ready to Ensure Compliance?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let us help you navigate complex regulatory requirements and keep your business compliant and protected.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Request Compliance Service
              </h3>
              <ServiceRequestForm selectedService="Compliance" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
