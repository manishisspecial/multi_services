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
  ArrowRight,
  CheckCircle,
  Star
} from 'lucide-react'
import ServiceCard from '@/components/ServiceCard'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const services = [
  {
    icon: Users,
    title: 'HR Services',
    description: 'Complete human resources solutions including recruitment, payroll, and employee management.',
    href: '/services/hr'
  },
  {
    icon: Calculator,
    title: 'Accounting',
    description: 'Professional accounting services, bookkeeping, tax preparation, and financial consulting.',
    href: '/services/accounting'
  },
  {
    icon: Scale,
    title: 'Legal Services',
    description: 'Expert legal advice, contract drafting, compliance, and business law support.',
    href: '/services/legal'
  },
  {
    icon: CreditCard,
    title: 'Banking',
    description: 'Banking solutions, loan processing, financial planning, and investment advisory.',
    href: '/services/banking'
  },
  {
    icon: Laptop,
    title: 'IT & Tech',
    description: 'Technology solutions, software development, IT support, and digital transformation.',
    href: '/services/it-tech'
  },
  {
    icon: Megaphone,
    title: 'Marketing',
    description: 'Digital marketing, branding, advertising, and growth strategies for your business.',
    href: '/services/marketing'
  },
  {
    icon: TrendingUp,
    title: 'Business Consulting',
    description: 'Strategic business consulting, process optimization, and growth planning.',
    href: '/services/consulting'
  },
  {
    icon: Printer,
    title: 'Printing',
    description: 'Professional printing services, design, and marketing materials production.',
    href: '/services/printing'
  },
  {
    icon: Shield,
    title: 'Insurance',
    description: 'Comprehensive insurance solutions for businesses and individuals.',
    href: '/services/insurance'
  },
  {
    icon: FileText,
    title: 'Compliance',
    description: 'Regulatory compliance, documentation, and government tender assistance.',
    href: '/services/compliance'
  }
]

const features = [
  {
    icon: CheckCircle,
    title: 'Expert Team',
    description: 'Professional experts with years of experience in their respective fields.'
  },
  {
    icon: CheckCircle,
    title: '24/7 Support',
    description: 'Round-the-clock customer support to address your needs anytime.'
  },
  {
    icon: CheckCircle,
    title: 'Affordable Pricing',
    description: 'Competitive pricing with flexible packages to suit your budget.'
  },
  {
    icon: CheckCircle,
    title: 'Fast Delivery',
    description: 'Quick turnaround times without compromising on quality.'
  }
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc.',
    content: 'MultiService Pro has been instrumental in our business growth. Their comprehensive services saved us time and money.',
    rating: 5
  },
  {
    name: 'Michael Chen',
    company: 'Global Solutions Ltd.',
    content: 'Professional, reliable, and efficient. They handle all our business needs with expertise and care.',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    company: 'Creative Agency',
    content: 'Outstanding service quality and customer support. Highly recommended for any business.',
    rating: 5
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient section-padding relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 animate-fade-in-up">
              One-Stop Solution for All Your{' '}
              <span className="text-gradient">Business Needs</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              From HR and accounting to legal and IT services, we provide comprehensive business solutions 
              to help your company grow and succeed in today's competitive market.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <Link href="/contact" className="btn-primary text-lg px-10 py-4 inline-flex items-center">
                Request a Service
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/about" className="btn-secondary text-lg px-10 py-4">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-white relative">
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Our Comprehensive Services
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              We offer a wide range of professional services to meet all your business requirements 
              under one roof.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {services.map((service, index) => (
              <div
                key={service.title}
                className="animate-fade-in-up"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <ServiceCard
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  href={service.href}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-primary-50 relative">
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Why Choose MultiService Pro?
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              We are committed to delivering excellence and value to our clients through our proven track record.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="card-feature text-center animate-fade-in-up"
                style={{animationDelay: `${index * 150}ms`}}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 text-primary-600 rounded-2xl mb-6 shadow-soft">
                  <feature.icon className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-white relative">
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              What Our Clients Say
            </h2>
            <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Don't just take our word for it. Here's what our satisfied clients have to say about us.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index} 
                className="card text-center animate-fade-in-up"
                style={{animationDelay: `${index * 200}ms`}}
              >
                <div className="flex justify-center mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-6 w-6 text-warning-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-8 leading-relaxed text-lg">
                  "{testimonial.content}"
                </p>
                <div>
                  <h4 className="font-bold text-gray-900 text-xl mb-2">{testimonial.name}</h4>
                  <p className="text-primary-600 font-semibold">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary-600/90 to-primary-800/90"></div>
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full filter blur-xl animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent-400/20 rounded-full filter blur-xl animate-float" style={{animationDelay: '3s'}}></div>
        </div>
        
        <div className="container-custom relative z-10">
          <div className="text-center max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 animate-fade-in-up">
              Ready to Get Started?
            </h2>
            <p className="text-xl md:text-2xl text-primary-100 mb-12 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Let us help you streamline your business operations and achieve your goals. 
              Contact us today for a free consultation.
            </p>
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-10 shadow-large animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <h3 className="text-3xl font-bold text-gray-900 mb-8">
                Request a Service
              </h3>
              <ServiceRequestForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
