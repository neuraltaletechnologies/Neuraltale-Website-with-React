'use client'

import { Blocks } from 'lucide-react'
import PageIntro from './PageIntro'
import { useState } from 'react'
import Link from 'next/link'
import { 
  FaWifi, 
  FaStore, 
  FaGraduationCap, 
  FaHotel,
  FaBuilding,
  FaMobile,
  FaCreditCard,
  FaShieldAlt,
  FaArrowRight,
  FaCheck,
  FaCalendarAlt,
  FaDownload
} from 'react-icons/fa'

const SolutionsPage = () => {
  const [selectedIndustry, setSelectedIndustry] = useState('sme')

  const industries = [
    {
      id: 'sme',
      name: 'SMEs',
      icon: FaBuilding,
      title: 'Small & Medium Enterprises',
      description: 'Complete technology infrastructure for growing businesses',
      solutions: [
        'Business Wi-Fi Networks',
        'Point-of-Sale Systems', 
        'Customer Management Software',
        'Mobile Payment Integration',
        'Cloud Storage & Backup',
        'Cybersecurity Solutions'
      ],
      benefits: [
        'Increase operational efficiency by 40%',
        'Reduce IT costs by 30%',
        'Improve customer experience',
        'Scale technology with business growth'
      ]
    },
    {
      id: 'hospitality',
      name: 'Hospitality',
      icon: FaHotel,
      title: 'Hotels & Restaurants',
      description: 'Guest-focused technology solutions for hospitality businesses',
      solutions: [
        'Guest Wi-Fi Hotspots',
        'Property Management Systems',
        'Online Booking Integration',
        'Digital Menu & Ordering',
        'Payment Gateway Integration',
        'Guest Analytics Dashboard'
      ],
      benefits: [
        'Enhance guest satisfaction',
        'Streamline operations',
        'Increase direct bookings',
        'Improve revenue per guest'
      ]
    },
    {
      id: 'education',
      name: 'Education',
      icon: FaGraduationCap,
      title: 'Educational Institutions',
      description: 'Digital learning infrastructure for schools and universities',
      solutions: [
        'Campus-wide Wi-Fi Networks',
        'Learning Management Systems',
        'Student Information Systems',
        'Digital Library Solutions',
        'Online Examination Platforms',
        'Virtual Classroom Setup'
      ],
      benefits: [
        'Enable digital learning',
        'Improve student engagement',
        'Streamline administration',
        'Support remote education'
      ]
    },
    {
      id: 'retail',
      name: 'Retail',
      icon: FaStore,
      title: 'Retail & Commerce',
      description: 'Modern retail technology for enhanced customer experiences',
      solutions: [
        'In-store Wi-Fi Networks',
        'Inventory Management Systems',
        'Mobile POS Solutions',
        'Customer Loyalty Programs',
        'E-commerce Integration',
        'Analytics & Reporting'
      ],
      benefits: [
        'Boost customer engagement',
        'Optimize inventory management',
        'Increase sales conversion',
        'Gain valuable insights'
      ]
    }
  ]

  const selectedIndustryData = industries.find(industry => industry.id === selectedIndustry)

  return (
    <div className="min-h-screen bg-white">
      <PageIntro
        title="Business"
        highlight="solutions"
        description="Explore how our software, networks and payment systems work together in shops, schools, hotels and offices."
        icon={Blocks}
        action={{ href: "/#contact", label: "Get a consultation" }}
      />

      {/* Industry Solutions */}
      <section id="industries" className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Industry-Specific Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose your industry to discover tailored technology solutions that address 
              your specific business needs and challenges.
            </p>
          </div>

          {/* Industry Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {industries.map((industry) => (
              <button
                key={industry.id}
                aria-pressed={selectedIndustry === industry.id}
                onClick={() => setSelectedIndustry(industry.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-full border transition-all duration-300 ${
                  selectedIndustry === industry.id
                    ? 'bg-corporate-primary text-white border-corporate-primary'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-corporate-accent hover:text-corporate-ocean'
                }`}
              >
                <industry.icon className="w-6 h-6" />
                <span className="font-semibold">{industry.name}</span>
              </button>
            ))}
          </div>

          {/* Selected Industry Details */}
          {selectedIndustryData && (
            <div className="bg-white rounded-3xl shadow-sm border border-corporate-border p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-12">
                <div>
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-corporate-mist rounded-lg mr-4">
                      <selectedIndustryData.icon className="w-8 h-8 text-corporate-ocean" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedIndustryData.title}</h3>
                      <p className="text-gray-600">{selectedIndustryData.description}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">Our Solutions Include:</h4>
                    <div className="space-y-3">
                      {selectedIndustryData.solutions.map((solution, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <FaCheck className="w-4 h-4 text-teal-500 flex-shrink-0" />
                          <span className="text-gray-700">{solution}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                      href="/services"
                      className="flex-1 bg-corporate-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-corporate-ocean transition-colors duration-300 flex items-center justify-center space-x-2"
                    >
                      <span>View Services</span>
                      <FaArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/contact"
                      className="flex-1 border border-corporate-primary text-corporate-ocean px-6 py-3 rounded-full font-semibold hover:bg-corporate-paper transition-colors duration-300"
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-6">Key Benefits:</h4>
                  <div className="space-y-4 mb-8">
                    {selectedIndustryData.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                          <FaCheck className="w-3 h-3 text-teal-600" />
                        </div>
                        <span className="text-gray-700">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-corporate-paper rounded-lg p-6">
                    <h5 className="font-semibold text-gray-900 mb-3">Ready to Get Started?</h5>
                    <p className="text-gray-600 mb-4">
                      Schedule a free consultation to discuss your specific needs and get a custom solution proposal.
                    </p>
                    <div className="flex flex-col space-y-3">
                      <Link
                        href="/contact"
                        className="flex items-center justify-center space-x-2 bg-corporate-primary text-white px-4 py-2 rounded-lg hover:bg-corporate-ocean transition-colors"
                      >
                        <FaCalendarAlt className="w-4 h-4" />
                        <span>Schedule Consultation</span>
                      </Link>
                      <Link
                        href="#"
                        className="flex items-center justify-center space-x-2 text-corporate-ocean hover:text-corporate-primary transition-colors"
                      >
                        <FaDownload className="w-4 h-4" />
                        <span>Download Company Profile</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Core Technology Stack */}
      <section id="integrations" className="scroll-mt-20 py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Our Technology Stack
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We leverage cutting-edge technologies to deliver robust, scalable solutions 
              across all industries.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: FaWifi,
                title: 'Wi-Fi Infrastructure',
                description: 'Enterprise-grade networking with Omada and UniFi solutions',
                technologies: ['TP-Link Omada', 'Ubiquiti UniFi', 'Cisco Meraki', 'Aruba Networks']
              },
              {
                icon: FaMobile,
                title: 'Mobile Solutions',
                description: 'Cross-platform mobile applications for business needs',
                technologies: ['React Native', 'Flutter', 'Progressive Web Apps', 'Native iOS/Android']
              },
              {
                icon: FaCreditCard,
                title: 'Payment Integration',
                description: 'Seamless payment processing for Tanzanian businesses',
                technologies: ['M-Pesa API', 'Airtel Money', 'Tigo Pesa', 'VISA/Mastercard']
              },
              {
                icon: FaShieldAlt,
                title: 'Cybersecurity',
                description: 'Comprehensive security solutions and monitoring',
                technologies: ['Firewall Setup', 'VPN Solutions', 'Security Monitoring', 'Compliance']
              }
            ].map((tech, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-corporate-mist rounded-full flex items-center justify-center mx-auto mb-4">
                  <tech.icon className="w-8 h-8 text-corporate-ocean" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{tech.title}</h3>
                <p className="text-gray-600 mb-4">{tech.description}</p>
                <div className="space-y-1">
                  {tech.technologies.map((technology, techIndex) => (
                    <div key={techIndex} className="text-sm text-gray-500">
                      {technology}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-corporate-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white mb-6">
            Transform Your Business with Technology
          </h2>
          <p className="text-xl text-corporate-light mb-8">
            Join hundreds of businesses across Tanzania that have modernized their operations 
            with NEURALTALE's technology solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-corporate-ocean font-bold rounded-full hover:bg-gray-100 transition-colors duration-300"
            >
              Start Your Project
            </Link>
            <Link
              href="/case-studies"
              className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-corporate-ocean transition-colors duration-300"
            >
              View Success Stories
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default SolutionsPage
