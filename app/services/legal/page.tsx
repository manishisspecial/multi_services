import { Scale, CheckCircle, ArrowRight, Star, Clock, Shield, TrendingUp, Award, Zap, Gavel, Target, FileText, MessageCircle, Phone, Mail, MapPin, BookOpen, Users, Briefcase, Lock } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const serviceName = "Justice Craft"
const serviceTagline = "Where Rights Meet Right"

const offerings = [
  'Contract Drafting & Review',
  'Legal Compliance & Risk Assessment',
  'Business Law & Corporate Governance',
  'Intellectual Property Protection',
  'Employment Law & HR Legal Support',
  'Litigation Support & Dispute Resolution',
  'Regulatory Compliance & Government Relations',
  'Legal Document Preparation',
  'Legal Consultation & Advisory Services',
  'Trademark & Copyright Registration'
]

const benefits = [
  'Comprehensive legal protection',
  'Reduced legal risks',
  'Compliance with regulations',
  'Expert legal guidance',
  'Cost-effective solutions',
  'Peace of mind'
]

const features = [
  {
    icon: Scale,
    title: 'Legal Excellence',
    description: 'Expert legal counsel that protects your rights and ensures justice prevails'
  },
  {
    icon: Shield,
    title: 'Risk Protection',
    description: 'Comprehensive legal protection that shields your business from potential threats'
  },
  {
    icon: Gavel,
    title: 'Dispute Resolution',
    description: 'Skilled mediation and litigation support to resolve conflicts efficiently'
  },
  {
    icon: Lock,
    title: 'Compliance Assurance',
    description: 'Stay compliant with all regulations and avoid costly legal penalties'
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$299',
    period: '/month',
    description: 'Perfect for small businesses',
    features: [
      'Basic legal consultation',
      'Contract review (up to 5/month)',
      'Legal document templates',
      'Email support',
      'Compliance checklist'
    ],
    popular: false
  },
  {
    name: 'Professional',
    price: '$599',
    period: '/month',
    description: 'Most popular for growing companies',
    features: [
      'Unlimited legal consultation',
      'Contract drafting & review',
      'Legal compliance monitoring',
      'Priority support',
      'Document preparation',
      'Up to 20 hours/month'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored for large organizations',
    features: [
      'Dedicated legal team',
      'Full legal department services',
      '24/7 legal support',
      'Custom legal solutions',
      'Unlimited hours',
      'Litigation support'
    ],
    popular: false
  }
]

const testimonials = [
  {
    name: 'Jennifer Adams',
    company: 'Adams & Partners',
    role: 'Managing Partner',
    content: 'Justice Craft saved us from a major legal disaster. Their expertise and quick response prevented a costly lawsuit!',
    rating: 5
  },
  {
    name: 'Michael Torres',
    company: 'Torres Industries',
    role: 'CEO',
    content: 'The legal protection we get is incredible. We sleep better knowing our business is fully protected.',
    rating: 5
  },
  {
    name: 'Sarah Wilson',
    company: 'Wilson Ventures',
    role: 'Founder',
    content: 'Finally, legal services that actually work! Our compliance issues disappeared and our contracts are bulletproof.',
    rating: 5
  }
]

const faqs = [
  {
    question: 'How quickly can you review our contracts?',
    answer: 'We typically review contracts within 24-48 hours for standard documents, and 3-5 business days for complex agreements.'
  },
  {
    question: 'Do you handle all types of legal matters?',
    answer: 'Yes! We cover business law, employment law, intellectual property, compliance, and general corporate legal matters.'
  },
  {
    question: 'What makes your legal services different?',
    answer: 'We combine traditional legal expertise with modern technology and a client-first approach to deliver faster, more cost-effective solutions.'
  },
  {
    question: 'Can you represent us in court?',
    answer: 'Yes! Our experienced attorneys can represent you in court proceedings and provide full litigation support when needed.'
  }
]

export const metadata = {
  title: `${serviceName} - ${serviceTagline} | MultiService Pro`,
  description: `${serviceName}: Transform your legal protection with our magical approach to law, compliance, and justice.`,
}

export default function LegalServicePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-indigo-50 via-purple-50 to-blue-100 section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/5 to-purple-600/5"></div>
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl mb-6 shadow-2xl">
                <Scale className="h-10 w-10" />
              </div>
              <div className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ⚖️ Magical Legal Solutions
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  {serviceName}
                </span>
              </h1>
              <p className="text-2xl text-gray-600 leading-relaxed mb-4 font-medium">
                {serviceTagline}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Transform your legal protection with our magical approach to law, 
                compliance, and justice. Where your rights are protected and justice prevails.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="#pricing" className="btn-primary text-lg px-8 py-4">
                  Start Your Legal Magic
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
                  <Gavel className="h-4 w-4 text-indigo-500 mr-1" />
                  <span>500+ Cases Won</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-purple-500 mr-1" />
                  <span>Bar Certified</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Start Your Legal Magic
                  </h3>
                  <p className="text-gray-600">Get a personalized legal assessment</p>
                </div>
                <ServiceRequestForm selectedService="Justice Craft" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the powerful features that make Justice Craft the most magical legal solution
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-feature group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-100 to-purple-100 text-indigo-600 rounded-2xl mb-6 group-hover:from-indigo-600 group-hover:to-purple-600 group-hover:text-white transition-all duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-indigo-600 transition-colors duration-300">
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
                Complete <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Legal Solutions</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to transform your legal protection from ordinary to extraordinary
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
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-indigo-600 transition-colors duration-300">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-8">
                  Why Choose Justice Craft
                </h3>
                <ul className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-purple-600 transition-colors duration-300">{benefit}</span>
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
              Magical <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Pricing</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your magical legal transformation journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'ring-2 ring-indigo-600 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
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
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700' 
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
      <section className="section-padding bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Justice Craft has protected businesses like yours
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
              Our Magical <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 4-step process that transforms your legal protection from ordinary to extraordinary
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Assessment</h3>
              <p className="text-gray-600 leading-relaxed">We analyze your legal needs and identify potential risks and opportunities for protection.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Strategy</h3>
              <p className="text-gray-600 leading-relaxed">We develop a comprehensive legal strategy tailored to your business needs and objectives.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-pink-600 to-rose-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Implementation</h3>
              <p className="text-gray-600 leading-relaxed">We implement the legal solutions and provide ongoing support throughout the process.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-rose-600 to-red-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                4
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Protection</h3>
              <p className="text-gray-600 leading-relaxed">We continuously monitor and protect your legal interests for long-term security.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know about Justice Craft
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
      <section id="request-service" className="section-padding bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20"></div>
        <div className="container-custom relative">
          <div className="text-center max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Legal Magic?
            </h2>
            <p className="text-xl text-indigo-100 mb-8 leading-relaxed">
              Transform your legal protection from ordinary to extraordinary. Join hundreds of businesses 
              who have already discovered the magic of Justice Craft.
            </p>
            <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Start Your Legal Magic Today
              </h3>
              <p className="text-gray-600 mb-6">Get a personalized legal assessment and see how we can protect your business</p>
              <ServiceRequestForm selectedService="Justice Craft" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-indigo-600 hover:bg-gray-100 text-lg px-8 py-4">
                Schedule Free Consultation
              </Link>
              <Link href="tel:+1234567890" className="btn-secondary border-white text-white hover:bg-white hover:text-indigo-600 text-lg px-8 py-4">
                Call Us Now
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center space-x-8 text-indigo-100">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                <span>legal@multiservicepro.com</span>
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