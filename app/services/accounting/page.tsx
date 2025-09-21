import { Calculator, CheckCircle, ArrowRight, Star, Clock, Shield, TrendingUp, Award, Zap, DollarSign, Target, BarChart3, FileText, MessageCircle, Phone, Mail, MapPin, PieChart, Receipt, CreditCard, Banknote } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const serviceName = "Financial Wizardry"
const serviceTagline = "Where Numbers Tell Stories"

const offerings = [
  'Bookkeeping & Accounting Services',
  'Tax Preparation & Filing',
  'Financial Statement Preparation',
  'Payroll Processing & Management',
  'Budget Planning & Forecasting',
  'Cash Flow Management',
  'Financial Analysis & Reporting',
  'Audit Support & Preparation',
  'Tax Planning & Strategy',
  'Business Financial Consulting'
]

const benefits = [
  'Accurate financial records',
  'Reduced tax burden',
  'Better cash flow management',
  'Compliance with regulations',
  'Strategic financial insights',
  'Time and cost savings'
]

const features = [
  {
    icon: Calculator,
    title: 'Precision Bookkeeping',
    description: 'Crystal-clear financial records that tell the story of your business success'
  },
  {
    icon: PieChart,
    title: 'Strategic Tax Planning',
    description: 'Minimize your tax burden while maximizing your business growth potential'
  },
  {
    icon: BarChart3,
    title: 'Financial Intelligence',
    description: 'Transform raw numbers into actionable business insights and strategies'
  },
  {
    icon: Shield,
    title: 'Compliance Protection',
    description: 'Stay compliant with all financial regulations and avoid costly penalties'
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$199',
    period: '/month',
    description: 'Perfect for small businesses',
    features: [
      'Basic bookkeeping',
      'Monthly financial reports',
      'Tax preparation',
      'Email support',
      'Up to $500K revenue'
    ],
    popular: false
  },
  {
    name: 'Professional',
    price: '$399',
    period: '/month',
    description: 'Most popular for growing companies',
    features: [
      'Full accounting services',
      'Advanced reporting',
      'Tax planning',
      'Payroll processing',
      'Priority support',
      'Up to $2M revenue'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored for large organizations',
    features: [
      'Custom financial solutions',
      'Dedicated accountant',
      'Advanced analytics',
      '24/7 support',
      'Unlimited revenue',
      'Custom integrations'
    ],
    popular: false
  }
]

const testimonials = [
  {
    name: 'David Thompson',
    company: 'Thompson Enterprises',
    role: 'CEO',
    content: 'Financial Wizardry transformed our accounting from chaos to clarity. We saved 30% on taxes and our cash flow improved dramatically!',
    rating: 5
  },
  {
    name: 'Lisa Martinez',
    company: 'Martinez & Associates',
    role: 'Managing Partner',
    content: 'The financial insights we get are pure magic! Our business has grown 50% since implementing their strategies.',
    rating: 5
  },
  {
    name: 'Robert Kim',
    company: 'Kim Ventures',
    role: 'Founder',
    content: 'Finally, accounting that makes sense! Our financial health has never been better, and we sleep better at night.',
    rating: 5
  }
]

const faqs = [
  {
    question: 'How quickly can you organize our financial records?',
    answer: 'We can typically clean up and organize your books within 2-4 weeks, depending on the complexity of your financial situation.'
  },
  {
    question: 'Do you handle all types of businesses?',
    answer: 'Yes! We work with businesses of all sizes and industries, from startups to large corporations, across various sectors.'
  },
  {
    question: 'What makes your tax planning different?',
    answer: 'We use advanced tax optimization strategies and stay updated with the latest tax laws to ensure you pay only what you owe, legally.'
  },
  {
    question: 'Can you help with IRS audits?',
    answer: 'Absolutely! Our experienced team provides full audit support and representation to help you navigate any IRS issues smoothly.'
  }
]

export const metadata = {
  title: `${serviceName} - ${serviceTagline} | MultiService Pro`,
  description: `${serviceName}: Transform your financial management with our magical approach to accounting, tax planning, and business intelligence.`,
}

export default function AccountingServicePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 to-emerald-600/5"></div>
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-2xl mb-6 shadow-2xl">
                <Calculator className="h-10 w-10" />
              </div>
              <div className="inline-block bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ✨ Magical Financial Solutions
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                  {serviceName}
                </span>
              </h1>
              <p className="text-2xl text-gray-600 leading-relaxed mb-4 font-medium">
                {serviceTagline}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Transform your financial management with our magical approach to accounting, 
                tax planning, and business intelligence. Where numbers become your competitive advantage.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="#pricing" className="btn-primary text-lg px-8 py-4">
                  Start Your Financial Magic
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
                  <BarChart3 className="h-4 w-4 text-green-500 mr-1" />
                  <span>1000+ Businesses</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-blue-500 mr-1" />
                  <span>CPA Certified</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Start Your Financial Magic
                  </h3>
                  <p className="text-gray-600">Get a personalized financial assessment</p>
                </div>
                <ServiceRequestForm selectedService="Financial Wizardry" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the powerful features that make Financial Wizardry the most magical accounting solution
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-feature group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-100 text-green-600 rounded-2xl mb-6 group-hover:from-green-600 group-hover:to-emerald-600 group-hover:text-white transition-all duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-green-600 transition-colors duration-300">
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
                Complete <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Financial Solutions</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to transform your financial management from ordinary to extraordinary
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
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-green-600 transition-colors duration-300">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-8">
                  Why Choose Financial Wizardry
                </h3>
                <ul className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-blue-600 transition-colors duration-300">{benefit}</span>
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
              Magical <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Pricing</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your magical financial transformation journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'ring-2 ring-green-600 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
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
                      ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-700 hover:to-emerald-700' 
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
      <section className="section-padding bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Financial Wizardry has transformed businesses like yours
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

      {/* Process Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Magical <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 4-step process that transforms your finances from ordinary to extraordinary
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Analysis</h3>
              <p className="text-gray-600 leading-relaxed">We analyze your current financial situation and identify opportunities for magical improvement.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-600 to-teal-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Strategy</h3>
              <p className="text-gray-600 leading-relaxed">We develop a customized financial strategy tailored to your business goals and objectives.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-teal-600 to-cyan-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Implementation</h3>
              <p className="text-gray-600 leading-relaxed">We implement the financial solutions and provide ongoing support throughout the process.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyan-600 to-blue-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                4
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Optimization</h3>
              <p className="text-gray-600 leading-relaxed">We continuously monitor and optimize your financial processes for magical results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know about Financial Wizardry
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="card">
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{faq.question}</h3>
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="request-service" className="section-padding bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20"></div>
        <div className="container-custom relative">
          <div className="text-center max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Financial Magic?
            </h2>
            <p className="text-xl text-green-100 mb-8 leading-relaxed">
              Transform your financial management from ordinary to extraordinary. Join thousands of businesses 
              who have already discovered the magic of Financial Wizardry.
            </p>
            <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Start Your Financial Magic Today
              </h3>
              <p className="text-gray-600 mb-6">Get a personalized financial assessment and see how we can transform your business</p>
              <ServiceRequestForm selectedService="Financial Wizardry" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-green-600 hover:bg-gray-100 text-lg px-8 py-4">
                Schedule Free Consultation
              </Link>
              <Link href="tel:+1234567890" className="btn-secondary border-white text-white hover:bg-white hover:text-green-600 text-lg px-8 py-4">
                Call Us Now
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center space-x-8 text-green-100">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                <span>finance@multiservicepro.com</span>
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