import { CreditCard, CheckCircle, ArrowRight, Star, Clock, Shield, TrendingUp, Award, Zap, DollarSign, Target, BarChart3, FileText, MessageCircle, Phone, Mail, MapPin, PieChart, Receipt, Banknote, Building2 } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const serviceName = "Wealth Enchantment"
const serviceTagline = "Where Dreams Meet Capital"

const offerings = [
  'Loan Processing & Applications',
  'Financial Planning & Advisory',
  'Investment Management',
  'Business Banking Solutions',
  'Credit Analysis & Management',
  'Cash Flow Management',
  'Merchant Services',
  'International Banking',
  'Insurance Products',
  'Retirement Planning'
]

const benefits = [
  'Access to competitive rates',
  'Expert financial guidance',
  'Streamlined banking processes',
  'Comprehensive financial planning',
  'Risk management solutions',
  'Personalized service'
]

const features = [
  {
    icon: CreditCard,
    title: 'Capital Magic',
    description: 'Transform your financial dreams into reality with our magical lending solutions'
  },
  {
    icon: TrendingUp,
    title: 'Investment Alchemy',
    description: 'Turn your money into wealth with our proven investment strategies'
  },
  {
    icon: Shield,
    title: 'Financial Protection',
    description: 'Safeguard your assets with our comprehensive risk management solutions'
  },
  {
    icon: Building2,
    title: 'Business Growth',
    description: 'Accelerate your business growth with our tailored financial solutions'
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$199',
    period: '/month',
    description: 'Perfect for small businesses',
    features: [
      'Basic business account',
      'Online banking',
      'Monthly financial review',
      'Email support',
      'Up to $50K credit line'
    ],
    popular: false
  },
  {
    name: 'Professional',
    price: '$399',
    period: '/month',
    description: 'Most popular for growing companies',
    features: [
      'Premium business account',
      'Advanced banking features',
      'Investment advisory',
      'Priority support',
      'Up to $500K credit line',
      'Financial planning'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored for large organizations',
    features: [
      'Custom banking solutions',
      'Dedicated relationship manager',
      'Advanced investment strategies',
      '24/7 support',
      'Unlimited credit line',
      'Custom integrations'
    ],
    popular: false
  }
]

const testimonials = [
  {
    name: 'James Wilson',
    company: 'Wilson Enterprises',
    role: 'CEO',
    content: 'Wealth Enchantment transformed our financial strategy. We secured a $2M loan in record time and our investments have grown 40%!',
    rating: 5
  },
  {
    name: 'Maria Garcia',
    company: 'Garcia Holdings',
    role: 'Managing Director',
    content: 'The financial magic is real! Our cash flow improved dramatically and we finally have the capital to expand.',
    rating: 5
  },
  {
    name: 'David Lee',
    company: 'Lee Ventures',
    role: 'Founder',
    content: 'Finally, banking that works for entrepreneurs! Their investment advice has been spot-on and our portfolio is thriving.',
    rating: 5
  }
]

const faqs = [
  {
    question: 'How quickly can you process a loan application?',
    answer: 'We can typically process loan applications within 24-48 hours for standard requests, and 3-5 business days for complex applications.'
  },
  {
    question: 'What types of businesses do you work with?',
    answer: 'We work with businesses of all sizes and industries, from startups to large corporations, across various sectors.'
  },
  {
    question: 'What makes your investment strategies different?',
    answer: 'We use advanced financial modeling, market analysis, and personalized strategies tailored to your risk tolerance and goals.'
  },
  {
    question: 'Do you offer international banking services?',
    answer: 'Yes! We provide comprehensive international banking services including foreign exchange, cross-border payments, and global investment opportunities.'
  }
]

export const metadata = {
  title: `${serviceName} - ${serviceTagline} | MultiService Pro`,
  description: `${serviceName}: Transform your financial future with our magical approach to banking, investments, and wealth creation.`,
}

export default function BankingServicePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-100 section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/5 to-yellow-600/5"></div>
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-600 to-yellow-600 text-white rounded-2xl mb-6 shadow-2xl">
                <CreditCard className="h-10 w-10" />
              </div>
              <div className="inline-block bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ✨ Magical Financial Solutions
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">
                  {serviceName}
                </span>
              </h1>
              <p className="text-2xl text-gray-600 leading-relaxed mb-4 font-medium">
                {serviceTagline}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Transform your financial future with our magical approach to banking, 
                investments, and wealth creation. Where your dreams become your reality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="#pricing" className="btn-primary text-lg px-8 py-4">
                  Start Your Wealth Magic
                </Link>
                <Link href="#demo" className="btn-secondary text-lg px-8 py-4">
                  Watch Demo
                </Link>
              </div>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-500 mr-1" />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="flex items-center">
                  <DollarSign className="h-4 w-4 text-amber-500 mr-1" />
                  <span>$2B+ Managed</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-orange-500 mr-1" />
                  <span>Bank Certified</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Start Your Wealth Magic
                  </h3>
                  <p className="text-gray-600">Get a personalized financial assessment</p>
                </div>
                <ServiceRequestForm selectedService="Wealth Enchantment" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-orange-400 to-red-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the powerful features that make Wealth Enchantment the most magical banking solution
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-feature group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-amber-100 to-yellow-100 text-amber-600 rounded-2xl mb-6 group-hover:from-amber-600 group-hover:to-yellow-600 group-hover:text-white transition-all duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-amber-600 transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Complete <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">Financial Solutions</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to transform your financial future from ordinary to extraordinary
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-8">
                  Our Magical Offerings
                </h3>
                <ul className="space-y-6">
                  {offerings.map((offering, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-amber-600 to-yellow-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-amber-600 transition-colors duration-300">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-8">
                  Why Choose Wealth Enchantment
                </h3>
                <ul className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-yellow-600 transition-colors duration-300">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">Pricing</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your magical wealth transformation journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'ring-2 ring-amber-600 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-5xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link 
                  href="#request-service" 
                  className={`w-full text-center py-3 px-6 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-amber-600 to-yellow-600 text-white hover:from-amber-700 hover:to-yellow-700' 
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  }`}
                >
                  Get Started
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gradient-to-br from-amber-50 to-yellow-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Wealth Enchantment has transformed businesses like yours
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="border-t pt-4">
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.role}, {testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="request-service" className="section-padding bg-gradient-to-br from-amber-600 via-yellow-600 to-orange-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-600/20 to-yellow-600/20"></div>
        <div className="container-custom relative">
          <div className="text-center max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Wealth Magic?
            </h2>
            <p className="text-xl text-amber-100 mb-8 leading-relaxed">
              Transform your financial future from ordinary to extraordinary. Join thousands of businesses 
              who have already discovered the magic of Wealth Enchantment.
            </p>
            <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Start Your Wealth Magic Today
              </h3>
              <p className="text-gray-600 mb-6">Get a personalized financial assessment and see how we can transform your wealth</p>
              <ServiceRequestForm selectedService="Wealth Enchantment" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-amber-600 hover:bg-gray-100 text-lg px-8 py-4">
                Schedule Free Consultation
              </Link>
              <Link href="tel:+1234567890" className="btn-secondary border-white text-white hover:bg-white hover:text-amber-600 text-lg px-8 py-4">
                Call Us Now
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center space-x-8 text-amber-100">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                <span>wealth@multiservicepro.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                <span>Available Worldwide</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
