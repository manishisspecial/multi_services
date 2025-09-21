import { 
  Users, 
  Calculator, 
  Scale, 
  CreditCard, 
  Laptop, 
  Megaphone, 
  TrendingUp, 
  Printer, 
  Shield, 
  FileText,
  ArrowRight
} from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'
import Link from 'next/link'

const services = [
  {
    icon: Users,
    title: 'HR Services',
    description: 'Complete human resources solutions including recruitment, payroll, and employee management.',
    href: '/services/hr',
    features: ['Recruitment & Staffing', 'Payroll Management', 'Employee Relations', 'HR Compliance']
  },
  {
    icon: Calculator,
    title: 'Accounting',
    description: 'Professional accounting services, bookkeeping, tax preparation, and financial consulting.',
    href: '/services/accounting',
    features: ['Bookkeeping', 'Tax Preparation', 'Financial Reporting', 'Audit Support']
  },
  {
    icon: Scale,
    title: 'Legal Services',
    description: 'Expert legal advice, contract drafting, compliance, and business law support.',
    href: '/services/legal',
    features: ['Contract Drafting', 'Legal Compliance', 'Business Law', 'Litigation Support']
  },
  {
    icon: CreditCard,
    title: 'Banking',
    description: 'Banking solutions, loan processing, financial planning, and investment advisory.',
    href: '/services/banking',
    features: ['Loan Processing', 'Financial Planning', 'Investment Advisory', 'Banking Solutions']
  },
  {
    icon: Laptop,
    title: 'IT & Tech',
    description: 'Technology solutions, software development, IT support, and digital transformation.',
    href: '/services/it-tech',
    features: ['Software Development', 'IT Support', 'Digital Transformation', 'Cloud Solutions']
  },
  {
    icon: Megaphone,
    title: 'Marketing',
    description: 'Digital marketing, branding, advertising, and growth strategies for your business.',
    href: '/services/marketing',
    features: ['Digital Marketing', 'Branding', 'Social Media', 'Content Creation']
  },
  {
    icon: TrendingUp,
    title: 'Business Consulting',
    description: 'Strategic business consulting, process optimization, and growth planning.',
    href: '/services/consulting',
    features: ['Strategic Planning', 'Process Optimization', 'Growth Planning', 'Market Analysis']
  },
  {
    icon: Printer,
    title: 'Printing',
    description: 'Professional printing services, design, and marketing materials production.',
    href: '/services/printing',
    features: ['Business Cards', 'Marketing Materials', 'Document Printing', 'Design Services']
  },
  {
    icon: Shield,
    title: 'Insurance',
    description: 'Comprehensive insurance solutions for businesses and individuals.',
    href: '/services/insurance',
    features: ['Business Insurance', 'Health Insurance', 'Property Insurance', 'Liability Coverage']
  },
  {
    icon: FileText,
    title: 'Compliance',
    description: 'Regulatory compliance, documentation, and government tender assistance.',
    href: '/services/compliance',
    features: ['Regulatory Compliance', 'Documentation', 'Government Tenders', 'Audit Preparation']
  }
]

export const metadata = {
  title: 'Our Services - MultiService Pro',
  description: 'Explore our comprehensive range of business services including HR, Accounting, Legal, Banking, IT, Marketing, and more.',
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-primary-600">Services</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We offer a comprehensive range of professional services designed to meet all your business needs. 
              From HR and accounting to legal and IT services, we've got you covered.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Business Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our wide range of services or combine multiple services for a complete business solution.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {services.map((service, index) => (
              <ServiceCard
                key={service.title}
                icon={service.icon}
                title={service.title}
                description={service.description}
                href={service.href}
                delay={index * 100}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Each service is designed to provide maximum value and support for your business growth.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.title} className="card">
                <div className="flex items-center mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg mr-4">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {service.title}
                  </h3>
                </div>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.href}
                  className="inline-flex items-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-200"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-600">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Need Multiple Services?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              We offer special packages for businesses that need multiple services. 
              Contact us to discuss your requirements and get a customized quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
                Get Custom Quote
              </Link>
              <Link href="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4">
                Schedule Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
