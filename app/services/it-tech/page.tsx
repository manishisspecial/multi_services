import { Laptop, CheckCircle } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const offerings = [
  'Software Development & Custom Solutions',
  'IT Support & Maintenance',
  'Cloud Migration & Management',
  'Network Setup & Security',
  'Database Design & Management',
  'Mobile App Development',
  'Digital Transformation',
  'Cybersecurity Solutions',
  'IT Consulting & Strategy',
  'System Integration'
]

const benefits = [
  'Modern technology solutions',
  'Improved efficiency',
  'Enhanced security',
  'Scalable infrastructure',
  'Expert technical support',
  'Future-proof technology'
]

export const metadata = {
  title: 'IT & Tech Services - MultiService Pro',
  description: 'Comprehensive IT and technology services including software development, cloud solutions, cybersecurity, and digital transformation.',
}

export default function ITTechServicePage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-full mb-6">
                <Laptop className="h-8 w-8" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                IT & Tech Services
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                Cutting-edge technology solutions to modernize your business operations and drive digital transformation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#request-service" className="btn-primary">
                  Request IT Service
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
              <ServiceRequestForm selectedService="IT & Tech" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
              Complete Technology Solutions
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12 text-center">
              Our IT services help you leverage technology to improve efficiency, security, and growth.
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
                  Why Choose Our IT Services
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
              Ready to Modernize Your Business?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let us help you leverage technology to transform your business operations and achieve digital success.
            </p>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                Request IT Service
              </h3>
              <ServiceRequestForm selectedService="IT & Tech" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
