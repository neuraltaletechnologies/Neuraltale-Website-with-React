'use client'

import { BriefcaseBusiness } from 'lucide-react'
import PageIntro from './PageIntro'
import { useState } from 'react'
import Link from 'next/link'
import { 
  FaBuilding,
  FaHotel,
  FaGraduationCap,
  FaStore,
  FaClock,
  FaUsers,
  FaArrowRight,
  FaQuoteLeft,
  FaCalendarAlt,
  FaDownload,
} from 'react-icons/fa'

const CaseStudiesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Industries', icon: FaBuilding },
    { id: 'sme', name: 'SMEs', icon: FaBuilding },
    { id: 'hospitality', name: 'Hospitality', icon: FaHotel },
    { id: 'education', name: 'Education', icon: FaGraduationCap },
    { id: 'retail', name: 'Retail', icon: FaStore }
  ]

  const caseStudies = [
    {
      id: 0,
      category: 'retail',
      title: 'Neurashop: AI-Powered E-commerce Platform',
      client: 'NEURALTALE Technologies',
      industry: 'AI E-commerce & Online Retail',
      location: 'Dar es Salaam, Tanzania',
      duration: 'Ongoing',
      teamSize: '5 specialists',
      challenge: 'Need for 24/7 online shopping experience with secure payments and nationwide delivery for technology equipment.',
      solution: 'Built comprehensive e-commerce platform with product catalog, secure checkout, M-Pesa integration, and order tracking.',
      results: [
        { metric: 'Product Catalog', value: '500+', period: 'products' },
        { metric: 'Secure Checkout', value: '100%', period: 'encrypted' },
        { metric: 'Payment Options', value: 'Multiple', period: 'methods' },
        { metric: 'Delivery Coverage', value: 'Nationwide', period: 'Tanzania' }
      ],
      technologies: ['Next.js E-commerce', 'M-Pesa Integration', 'Secure Payment Gateway', 'Order Management System'],
      testimonial: {
        quote: "Our e-shop provides customers with 24/7 access to quality technology equipment with secure payments and reliable delivery across Tanzania.",
        author: "Julius Peter Ntale",
        position: "CEO, NEURALTALE Technologies"
      },
      images: ['/images/case-studies/eshop-home.jpg', '/images/case-studies/eshop-products.jpg'],
      featured: true,
      liveUrl: 'https://neurashop.neuraltale.com'
    },
    {
      id: 1,
      category: 'sme',
      title: 'Mwenge Electronics: Digital Transformation Success',
      client: 'Mwenge Electronics Shop',
      industry: 'Electronics Retail',
      location: 'Dar es Salaam, Tanzania',
      duration: '3 months',
      teamSize: '4 specialists',
      challenge: 'Manual inventory tracking, cash-only payments, and lack of customer data insights were limiting growth potential.',
      solution: 'Implemented integrated POS system with inventory management, mobile payment integration, and customer analytics dashboard.',
      results: [
        { metric: 'Sales Increase', value: '45%', period: '6 months' },
        { metric: 'Inventory Accuracy', value: '98%', period: 'ongoing' },
        { metric: 'Customer Retention', value: '60%', period: '1 year' },
        { metric: 'Transaction Speed', value: '70%', period: 'faster' }
      ],
      technologies: ['Custom POS System', 'M-Pesa Integration', 'Cloud Database', 'Analytics Dashboard'],
      testimonial: {
        quote: "Neuraltale transformed our business operations completely. We now track every product, accept mobile payments, and understand our customers better. Sales have increased by 45% in just 6 months!",
        author: "James Mwalimu",
        position: "Owner, Mwenge Electronics"
      },
      images: ['/images/case-studies/mwenge-before.jpg', '/images/case-studies/mwenge-after.jpg'],
      featured: true
    },
    {
      id: 2,
      category: 'hospitality',
      title: 'Serengeti View Lodge: Guest Experience Revolution',
      client: 'Serengeti View Lodge',
      industry: 'Hospitality & Tourism',
      location: 'Arusha, Tanzania',
      duration: '4 months',
      teamSize: '6 specialists',
      challenge: 'Poor Wi-Fi connectivity, manual booking processes, and limited guest engagement were affecting satisfaction scores.',
      solution: 'Deployed enterprise Wi-Fi network, integrated booking system, and implemented guest portal with local attractions.',
      results: [
        { metric: 'Guest Satisfaction', value: '60%', period: 'improvement' },
        { metric: 'Direct Bookings', value: '35%', period: 'increase' },
        { metric: 'Wi-Fi Speed', value: '10x', period: 'faster' },
        { metric: 'Staff Efficiency', value: '40%', period: 'improvement' }
      ],
      technologies: ['UniFi Wi-Fi Network', 'Property Management System', 'Guest Portal', 'Online Booking Integration'],
      testimonial: {
        quote: "Our guests now enjoy seamless connectivity and digital services. The new system has significantly improved our operations and guest satisfaction ratings.",
        author: "Sarah Kimaro",
        position: "General Manager, Serengeti View Lodge"
      },
      images: ['/images/case-studies/serengeti-lobby.jpg', '/images/case-studies/serengeti-rooms.jpg'],
      featured: true
    },
    {
      id: 3,
      category: 'education',
      title: 'Arusha Technical College: Digital Learning Platform',
      client: 'Arusha Technical College',
      industry: 'Technical Education',
      location: 'Arusha, Tanzania',
      duration: '6 months',
      teamSize: '8 specialists',
      challenge: 'Limited digital infrastructure and no online learning capabilities during COVID-19 pandemic.',
      solution: 'Built comprehensive digital learning platform with campus-wide Wi-Fi and virtual classroom capabilities.',
      results: [
        { metric: 'Students Connected', value: '2,000+', period: 'students' },
        { metric: 'Online Courses', value: '150+', period: 'courses' },
        { metric: 'Learning Engagement', value: '80%', period: 'increase' },
        { metric: 'Admin Efficiency', value: '50%', period: 'improvement' }
      ],
      technologies: ['Learning Management System', 'Campus Wi-Fi', 'Virtual Classrooms', 'Student Portal'],
      testimonial: {
        quote: "Neuraltale enabled us to continue education during the pandemic. Our digital platform now serves over 2,000 students with excellent results.",
        author: "Dr. Peter Mollel",
        position: "Principal, Arusha Technical College"
      },
      images: ['/images/case-studies/atc-classroom.jpg', '/images/case-studies/atc-lab.jpg'],
      featured: false
    },
    {
      id: 4,
      category: 'retail',
      title: 'Mlimani City: Smart Retail Analytics',
      client: 'Mlimani City Mall Stores',
      industry: 'Retail & Shopping',
      location: 'Dar es Salaam, Tanzania',
      duration: '5 months',
      teamSize: '7 specialists',
      challenge: 'Multiple store owners lacked customer insights and unified loyalty programs across the mall.',
      solution: 'Implemented mall-wide Wi-Fi with customer analytics and integrated loyalty program across all participating stores.',
      results: [
        { metric: 'Customer Engagement', value: '85%', period: 'increase' },
        { metric: 'Repeat Visits', value: '55%', period: 'increase' },
        { metric: 'Average Spend', value: '30%', period: 'increase' },
        { metric: 'Data Insights', value: '100%', period: 'coverage' }
      ],
      technologies: ['Mall-wide Wi-Fi', 'Customer Analytics', 'Loyalty Platform', 'Mobile App'],
      testimonial: {
        quote: "The unified system gives us incredible insights into customer behavior. Our loyalty program has transformed how customers engage with our stores.",
        author: "Ahmed Hassan",
        position: "Mall Operations Manager"
      },
      images: ['/images/case-studies/mlimani-exterior.jpg', '/images/case-studies/mlimani-interior.jpg'],
      featured: false
    },
    {
      id: 5,
      category: 'sme',
      title: 'Kilimanjaro Coffee Co-op: Supply Chain Digitization',
      client: 'Kilimanjaro Coffee Cooperative',
      industry: 'Agriculture & Processing',
      location: 'Moshi, Tanzania',
      duration: '4 months',
      teamSize: '5 specialists',
      challenge: 'Manual tracking of coffee production and farmer payments led to inefficiencies and disputes.',
      solution: 'Digital supply chain management system with farmer portal and automated payment processing.',
      results: [
        { metric: 'Processing Efficiency', value: '65%', period: 'improvement' },
        { metric: 'Payment Accuracy', value: '99%', period: 'accuracy' },
        { metric: 'Farmer Satisfaction', value: '75%', period: 'increase' },
        { metric: 'Quality Tracking', value: '100%', period: 'visibility' }
      ],
      technologies: ['Supply Chain Management', 'Farmer Portal', 'Mobile Payments', 'Quality Tracking'],
      testimonial: {
        quote: "The digital system has revolutionized our operations. Farmers get paid faster and we have complete visibility into our supply chain.",
        author: "Grace Lyimo",
        position: "Cooperative Manager"
      },
      images: ['/images/case-studies/coffee-farm.jpg', '/images/case-studies/coffee-processing.jpg'],
      featured: false
    }
  ]

  const [selectedCase, setSelectedCase] = useState<typeof caseStudies[number] | null>(null)

  const filteredCases = selectedCategory === 'all' 
    ? caseStudies 
    : caseStudies.filter(caseStudy => caseStudy.category === selectedCategory)

  const featuredCases = caseStudies.filter(caseStudy => caseStudy.featured)

  return (
    <div className="min-h-screen bg-white">
      <PageIntro
        title="Our"
        highlight="work"
        description="Explore Neuraltale projects and see how businesses use our systems to manage sales, connect guests and serve customers."
        icon={BriefcaseBusiness}
      />

      {/* Featured Case Studies */}
      <section className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Featured Success Stories
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Highlighted projects that showcase the transformative power of our technology solutions.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {featuredCases.map((caseStudy) => (
              <div key={caseStudy.id} className="bg-white rounded-3xl shadow-sm border border-corporate-border overflow-hidden">
                <div className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-corporate-mist rounded-lg mr-3">
                      {categories.find(cat => cat.id === caseStudy.category)?.icon && (() => {
                        const IconComponent = categories.find(cat => cat.id === caseStudy.category)?.icon;
                        return IconComponent ? <IconComponent className="w-6 h-6 text-corporate-ocean" /> : null;
                      })()}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{caseStudy.client}</h3>
                      <p className="text-sm text-gray-500">{caseStudy.industry} • {caseStudy.location}</p>
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold text-gray-900 mb-3">{caseStudy.title}</h4>
                  <p className="text-gray-600 mb-6">{caseStudy.challenge}</p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {caseStudy.results.slice(0, 4).map((result, index) => (
                      <div key={index} className="text-center p-3 bg-corporate-paper rounded-lg">
                        <div className="text-2xl font-bold text-corporate-ocean">{result.value}</div>
                        <div className="text-xs text-gray-600">{result.metric}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <FaClock className="w-4 h-4 mr-1" />
                        {caseStudy.duration}
                      </div>
                      <div className="flex items-center">
                        <FaUsers className="w-4 h-4 mr-1" />
                        {caseStudy.teamSize}
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedCase(caseStudy)}
                      className="flex items-center space-x-2 text-corporate-ocean hover:text-corporate-primary font-semibold"
                    >
                      <span>Read Full Story</span>
                      <FaArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              All Case Studies
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Browse through our complete portfolio of successful projects across different industries.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg border-2 transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-corporate-primary text-white border-corporate-primary'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-corporate-accent hover:text-corporate-ocean'
                }`}
              >
                <category.icon className="w-5 h-5" />
                <span className="font-medium">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Case Studies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseStudy) => (
              <div key={caseStudy.id} className="bg-white border border-gray-200 rounded-xl hover:shadow-lg transition-shadow duration-300">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="p-2 bg-gray-100 rounded-lg mr-3">
                      {categories.find(cat => cat.id === caseStudy.category)?.icon && (() => {
                        const IconComponent = categories.find(cat => cat.id === caseStudy.category)?.icon;
                        return IconComponent ? <IconComponent className="w-5 h-5 text-gray-600" /> : null;
                      })()}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{caseStudy.client}</h3>
                      <p className="text-xs text-gray-500">{caseStudy.industry}</p>
                    </div>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2">{caseStudy.title}</h4>
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{caseStudy.challenge}</p>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {caseStudy.results.slice(0, 2).map((result, index) => (
                      <div key={index} className="text-center p-2 bg-corporate-paper rounded-lg">
                        <div className="text-lg font-bold text-corporate-ocean">{result.value}</div>
                        <div className="text-xs text-gray-600">{result.metric}</div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedCase(caseStudy)}
                    className="w-full bg-corporate-primary text-white py-2 rounded-lg hover:bg-corporate-ocean transition-colors duration-300"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for Case Study Details */}
      {selectedCase && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-corporate-primary bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedCase.title}</h2>
                  <p className="text-lg text-gray-600">{selectedCase.client} • {selectedCase.location}</p>
                </div>
                <button
                  aria-label="Close case study"
                  onClick={() => setSelectedCase(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">The Challenge</h3>
                  <p className="text-gray-600 mb-6">{selectedCase.challenge}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Solution</h3>
                  <p className="text-gray-600 mb-6">{selectedCase.solution}</p>

                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Technologies Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.technologies.map((tech: string, index: number) => (
                      <span key={index} className="px-3 py-1 bg-corporate-mist text-corporate-primary text-sm rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Results Achieved</h3>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {selectedCase.results.map((result, index) => (
                      <div key={index} className="text-center p-4 border border-gray-200 rounded-lg">
                        <div className="text-2xl font-bold text-corporate-ocean">{result.value}</div>
                        <div className="text-sm text-gray-600">{result.metric}</div>
                        <div className="text-xs text-gray-500">{result.period}</div>
                      </div>
                    ))}
                  </div>

                  <div className="bg-corporate-paper p-4 rounded-lg">
                    <FaQuoteLeft className="w-6 h-6 text-corporate-ocean mb-2" />
                    <p className="text-gray-700 italic mb-3">"{selectedCase.testimonial.quote}"</p>
                    <div className="text-sm">
                      <div className="font-semibold text-gray-900">{selectedCase.testimonial.author}</div>
                      <div className="text-gray-600">{selectedCase.testimonial.position}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {selectedCase.liveUrl && (
                  <a
                    href={selectedCase.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-corporate-primary text-white rounded-lg hover:bg-teal-700 transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <FaArrowRight className="w-4 h-4" />
                    <span>Visit Website</span>
                  </a>
                )}
                <Link
                  href="/contact"
                  className="px-6 py-3 bg-corporate-primary text-white rounded-lg hover:bg-corporate-ocean transition-colors duration-300 flex items-center justify-center space-x-2"
                >
                  <FaCalendarAlt className="w-4 h-4" />
                  <span>Start Your Project</span>
                </Link>
                <a
                  download={selectedCase.client + ' - Neuraltale.txt'}
                  href={'data:text/plain;charset=utf-8,' + encodeURIComponent([
                    selectedCase.title, selectedCase.client, selectedCase.location,
                    selectedCase.challenge, selectedCase.solution,
                    ...selectedCase.results.map(result => [result.metric, result.value, result.period].join(' ')),
                    selectedCase.technologies.join(', '),
                  ].join('\n\n'))}
                  className="px-6 py-3 border border-corporate-primary text-corporate-ocean rounded-lg hover:bg-corporate-paper transition-colors duration-300 flex items-center justify-center space-x-2">
                  <FaDownload className="w-4 h-4" />
                  <span>Download Case Study</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-corporate-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-6">
            What would you like to build?
          </h2>
          <p className="text-xl text-corporate-light mb-8">
            Join the businesses that have transformed their operations and achieved 
            remarkable growth with our technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-corporate-ocean font-bold rounded-full hover:bg-gray-100 transition-colors duration-300"
            >
              Discuss your project
            </Link>
            <Link
              href="/solutions"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-corporate-ocean transition-colors duration-300"
            >
              Explore Solutions
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CaseStudiesPage
