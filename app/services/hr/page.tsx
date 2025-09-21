import { Users, CheckCircle, ArrowRight, Star, Clock, Shield, TrendingUp, Award, Zap, Heart, Target, Users2, Briefcase, Calendar, FileText, MessageCircle, Phone, Mail, MapPin } from 'lucide-react'
import ServiceRequestForm from '@/components/ServiceRequestForm'
import Link from 'next/link'

const serviceName = "Talent Alchemy"
const serviceTagline = "Where People Become Magic"

const offerings = [
  'Recruitment & Staffing Solutions',
  'Payroll Management & Processing',
  'Employee Onboarding & Training',
  'Performance Management Systems',
  'HR Policy Development',
  'Employee Relations & Conflict Resolution',
  'Benefits Administration',
  'HR Compliance & Legal Support',
  'Workforce Planning & Analytics',
  'Employee Engagement Programs'
]

const benefits = [
  'Streamlined HR processes',
  'Reduced administrative burden',
  'Compliance with labor laws',
  'Improved employee satisfaction',
  'Cost-effective solutions',
  'Expert HR guidance'
]

const features = [
  {
    icon: Users,
    title: 'Talent Acquisition Magic',
    description: 'Find the perfect candidates who align with your company culture and values'
  },
  {
    icon: TrendingUp,
    title: 'Performance Enhancement',
    description: 'Boost employee productivity with our proven performance management systems'
  },
  {
    icon: Shield,
    title: 'Compliance Protection',
    description: 'Stay compliant with all labor laws and regulations effortlessly'
  },
  {
    icon: Heart,
    title: 'Employee Wellbeing',
    description: 'Create a positive work environment that employees love'
  }
]

const pricingPlans = [
  {
    name: 'Starter',
    price: '$299',
    period: '/month',
    description: 'Perfect for small businesses',
    features: [
      'Basic payroll processing',
      'Employee onboarding',
      'HR policy templates',
      'Email support',
      'Up to 25 employees'
    ],
    popular: false
  },
  {
    name: 'Professional',
    price: '$599',
    period: '/month',
    description: 'Most popular for growing companies',
    features: [
      'Full payroll management',
      'Recruitment support',
      'Performance management',
      'Benefits administration',
      'Priority support',
      'Up to 100 employees'
    ],
    popular: true
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored for large organizations',
    features: [
      'Custom HR solutions',
      'Dedicated HR specialist',
      'Advanced analytics',
      '24/7 support',
      'Unlimited employees',
      'Custom integrations'
    ],
    popular: false
  }
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc.',
    role: 'CEO',
    content: 'Talent Alchemy transformed our HR from chaos to clarity. Our employee satisfaction increased by 40% in just 6 months!',
    rating: 5
  },
  {
    name: 'Michael Chen',
    company: 'GrowthCorp',
    role: 'HR Director',
    content: 'The recruitment magic is real! We found 3 perfect candidates in 2 weeks. This service is a game-changer.',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    company: 'InnovateLabs',
    role: 'Founder',
    content: 'Finally, HR that actually works! Our compliance issues disappeared and our team is happier than ever.',
    rating: 5
  }
]

const faqs = [
  {
    question: 'How quickly can you start working with our team?',
    answer: 'We can typically begin within 48 hours of contract signing. Our onboarding process is designed to be fast and efficient.'
  },
  {
    question: 'Do you work with remote teams?',
    answer: 'Absolutely! We specialize in both remote and hybrid team management. Our digital tools work seamlessly across all time zones.'
  },
  {
    question: 'What makes your recruitment process different?',
    answer: 'We use a combination of AI-powered screening, cultural fit assessment, and our proprietary "Magic Match" algorithm to find candidates who truly align with your company.'
  },
  {
    question: 'Can you handle complex compliance requirements?',
    answer: 'Yes! We stay updated with all federal, state, and local regulations. Our compliance experts ensure you never miss a requirement.'
  }
]

export const metadata = {
  title: `${serviceName} - ${serviceTagline} | MultiService Pro`,
  description: `${serviceName}: Transform your human resources with our magical approach to talent management, recruitment, and employee engagement.`,
}

export default function HRServicePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-blue-600/5"></div>
        <div className="container-custom relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl mb-6 shadow-2xl">
                <Users className="h-10 w-10" />
              </div>
              <div className="inline-block bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4">
                ✨ Magical HR Solutions
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  {serviceName}
                </span>
              </h1>
              <p className="text-2xl text-gray-600 leading-relaxed mb-4 font-medium">
                {serviceTagline}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Transform your human resources with our magical approach to talent management, 
                recruitment, and employee engagement. Where ordinary HR becomes extraordinary results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="#pricing" className="btn-primary text-lg px-8 py-4">
                  Start Your Magic Journey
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
                  <Users2 className="h-4 w-4 text-blue-500 mr-1" />
                  <span>500+ Companies</span>
                </div>
                <div className="flex items-center">
                  <Award className="h-4 w-4 text-green-500 mr-1" />
                  <span>Industry Leader</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Start Your Magic Today
                  </h3>
                  <p className="text-gray-600">Get a personalized quote in minutes</p>
                </div>
                <ServiceRequestForm selectedService="Talent Alchemy" />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-20 animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the powerful features that make Talent Alchemy the most magical HR solution in the market
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card-feature group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 text-purple-600 rounded-2xl mb-6 group-hover:from-purple-600 group-hover:to-blue-600 group-hover:text-white transition-all duration-300">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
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
                Complete <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Talent Solutions</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Everything you need to transform your human resources from ordinary to extraordinary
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
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <CheckCircle className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-purple-600 transition-colors duration-300">{offering}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-8">
                  Why Choose Talent Alchemy
                </h3>
                <ul className="space-y-6">
                  {benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mr-4 mt-1">
                        <Zap className="h-5 w-5 text-white" />
                      </div>
                      <span className="text-lg text-gray-700 group-hover:text-green-600 transition-colors duration-300">{benefit}</span>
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
              Magical <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Pricing</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your magical HR transformation journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`card relative ${plan.popular ? 'ring-2 ring-purple-600 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold">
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
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700' 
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
      <section className="section-padding bg-gradient-to-br from-purple-50 to-blue-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Magical <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Success Stories</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how Talent Alchemy has transformed companies like yours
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
              Our Magical <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Process</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven 4-step process that transforms your HR from ordinary to extraordinary
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Discovery</h3>
              <p className="text-gray-600 leading-relaxed">We analyze your current HR processes and identify areas for magical transformation.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Strategy</h3>
              <p className="text-gray-600 leading-relaxed">We develop a customized HR strategy tailored to your business needs and goals.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Implementation</h3>
              <p className="text-gray-600 leading-relaxed">We implement the HR solutions and provide ongoing support throughout the process.</p>
            </div>
            
            <div className="text-center group">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-2xl mb-6 text-2xl font-bold group-hover:scale-110 transition-transform duration-300">
                4
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Optimization</h3>
              <p className="text-gray-600 leading-relaxed">We continuously monitor and optimize your HR processes for magical results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Frequently Asked <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Questions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to know about Talent Alchemy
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
      <section id="request-service" className="section-padding bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20"></div>
        <div className="container-custom relative">
          <div className="text-center max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience the Magic?
            </h2>
            <p className="text-xl text-purple-100 mb-8 leading-relaxed">
              Transform your human resources from ordinary to extraordinary. Join hundreds of companies 
              who have already discovered the magic of Talent Alchemy.
            </p>
            <div className="bg-white rounded-3xl p-8 shadow-2xl mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Start Your Magical Journey Today
              </h3>
              <p className="text-gray-600 mb-6">Get a personalized quote and see how we can transform your HR</p>
              <ServiceRequestForm selectedService="Talent Alchemy" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary bg-white text-purple-600 hover:bg-gray-100 text-lg px-8 py-4">
                Schedule Free Consultation
              </Link>
              <Link href="tel:+1234567890" className="btn-secondary border-white text-white hover:bg-white hover:text-purple-600 text-lg px-8 py-4">
                Call Us Now
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center space-x-8 text-purple-100">
              <div className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 mr-2" />
                <span>talent@multiservicepro.com</span>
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
