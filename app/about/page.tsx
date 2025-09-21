import { 
  Target, 
  Eye, 
  Heart, 
  Users, 
  Award, 
  Clock, 
  Shield,
  TrendingUp,
  CheckCircle
} from 'lucide-react'

const stats = [
  { number: '500+', label: 'Happy Clients' },
  { number: '1000+', label: 'Projects Completed' },
  { number: '10+', label: 'Years Experience' },
  { number: '24/7', label: 'Customer Support' }
]

const values = [
  {
    icon: Heart,
    title: 'Client-Centric Approach',
    description: 'We put our clients at the center of everything we do, ensuring their success is our priority.'
  },
  {
    icon: Shield,
    title: 'Integrity & Trust',
    description: 'We maintain the highest ethical standards and build lasting relationships based on trust.'
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We strive for excellence in every project, delivering quality results that exceed expectations.'
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We work closely with our clients as partners, fostering collaboration and mutual success.'
  }
]

const team = [
  {
    name: 'John Smith',
    position: 'CEO & Founder',
    description: '20+ years in business consulting and strategic planning.',
    image: '/api/placeholder/300/300'
  },
  {
    name: 'Sarah Johnson',
    position: 'Head of Operations',
    description: 'Expert in process optimization and team management.',
    image: '/api/placeholder/300/300'
  },
  {
    name: 'Michael Chen',
    position: 'Technology Director',
    description: 'Leading digital transformation and IT solutions expert.',
    image: '/api/placeholder/300/300'
  },
  {
    name: 'Emily Rodriguez',
    position: 'Client Relations Manager',
    description: 'Dedicated to ensuring exceptional client experiences.',
    image: '/api/placeholder/300/300'
  }
]

export const metadata = {
  title: 'About Us - MultiService Pro',
  description: 'Learn about MultiService Pro\'s mission, vision, and commitment to providing comprehensive business solutions.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 section-padding">
        <div className="container-custom">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-primary-600">MultiService Pro</span>
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              We are a comprehensive business services company dedicated to helping businesses 
              of all sizes achieve their goals through expert solutions and personalized service.
            </p>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Mission */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                <Target className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To provide comprehensive, high-quality business services that empower our clients 
                to focus on their core operations while we handle their administrative, technical, 
                and strategic needs with excellence and integrity.
              </p>
            </div>

            {/* Vision */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                <Eye className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be the leading provider of integrated business services, recognized for our 
                innovation, reliability, and commitment to client success. We envision a future 
                where every business has access to the support they need to thrive.
              </p>
            </div>

            {/* Why Choose Us */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                <Heart className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
              <p className="text-gray-600 leading-relaxed">
                We combine deep industry expertise with a client-first approach, offering 
                personalized solutions that adapt to your unique business needs and help 
                you achieve sustainable growth and success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our success is measured by the success of our clients and the positive impact we create.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These values guide everything we do and shape our relationships with clients and partners.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-full mb-6">
                  <value.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our experienced professionals are dedicated to delivering exceptional results for our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card text-center">
                <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-16 w-16 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-primary-600 font-medium mb-3">
                  {member.position}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.description}
                </p>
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
              Ready to Work With Us?
            </h2>
            <p className="text-xl text-primary-100 mb-8 leading-relaxed">
              Let's discuss how we can help your business grow and succeed. 
              Contact us today for a free consultation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-4">
                Get In Touch
              </a>
              <a href="/services" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4">
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
