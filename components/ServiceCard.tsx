import Link from 'next/link'
import { LucideIcon } from 'lucide-react'

interface ServiceCardProps {
  icon: LucideIcon
  title: string
  description: string
  href: string
  delay?: number
}

const ServiceCard = ({ icon: Icon, title, description, href }: ServiceCardProps) => {
  return (
    <div className="card group cursor-pointer h-full">
      <Link href={href}>
        <div className="text-center h-full flex flex-col">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 text-primary-600 rounded-2xl mb-6 group-hover:from-primary-600 group-hover:to-primary-700 group-hover:text-white transition-all duration-300 shadow-soft group-hover:shadow-medium">
            <Icon className="h-10 w-10" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-primary-600 transition-colors duration-300">
            {title}
          </h3>
          <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
            {description}
          </p>
          <span className="inline-flex items-center text-primary-600 font-semibold group-hover:text-primary-700 transition-colors duration-300">
            Learn More
            <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Link>
    </div>
  )
}

export default ServiceCard
