'use client'

import Image from 'next/image'
import { Newspaper } from 'lucide-react'
import PageIntro from './PageIntro'
import { useState } from 'react'
import {
  FaDownload,
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaTwitter
} from 'react-icons/fa'

const Press = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const mediaCategories = [
    { id: 'all', name: 'All Resources', count: 8 },
    { id: 'logos', name: 'Logos', count: 3 },
    { id: 'photos', name: 'Photos', count: 3 },
    { id: 'documents', name: 'Documents', count: 2 }
  ]

  const mediaResources = [
    {
      id: 1,
      category: 'logos',
      title: 'Neuraltale logo',
      description: 'Scalable logo for print and web use',
      format: 'SVG',
      downloadUrl: '/logo.svg',
    },
    {
      id: 2,
      category: 'logos',
      title: 'Neuraltale Logo - White Version',
      description: 'Logo for dark backgrounds in various formats',
      format: 'PNG, SVG',
    },
    {
      id: 3,
      category: 'logos',
      title: 'Neuraltale icon',
      description: 'Logo for social media and digital publications',
      format: 'PNG',
      downloadUrl: '/logo.png',
    },
    {
      id: 4,
      category: 'photos',
      title: 'Office Photos',
      description: 'Professional photos of our Dar es Salaam office',
      format: 'JPG',
    },
    {
      id: 5,
      category: 'photos',
      title: 'Founder Photos',
      description: 'Professional headshots of Julius Ntale, Founder & CEO',
      format: 'JPG',
    },
    {
      id: 6,
      category: 'photos',
      title: 'Team Photos',
      description: 'Group photos and individual team member photos',
      format: 'JPG',
    },
    {
      id: 7,
      category: 'documents',
      title: 'Company Fact Sheet',
      description: 'Key facts, statistics, and company information',
      format: 'PDF',
    },
    {
      id: 8,
      category: 'documents',
      title: 'Brand Guidelines',
      description: 'Complete brand usage guidelines and style guide',
      format: 'PDF',
    }
  ]

  const pressReleases = [
    {
      id: 1,
      title: 'Neuraltale Expands Wi-Fi Infrastructure Services Across Tanzania',
      date: '2025-01-10',
      excerpt: 'Leading IT equipment supplier announces expansion of enterprise Wi-Fi services with focus on hospitality and education sectors.',
    },
    {
      id: 2,
      title: 'M-Pesa Integration Platform Launches for Small Businesses',
      date: '2024-12-15',
      excerpt: 'Neuraltale unveils comprehensive M-Pesa integration solution enabling small businesses to accept digital payments seamlessly.',
    },
    {
      id: 3,
      title: 'Partnership with TP-Link Strengthens Network Equipment Supply Chain',
      date: '2024-11-20',
      excerpt: 'Strategic partnership with TP-Link enhances Neuraltale\'s ability to deliver enterprise-grade networking solutions in East Africa.',
    }
  ]

  const awards = [
    {
      year: '2024',
      title: 'Best IT Service Provider - Tanzania Business Awards',
      organization: 'Tanzania Chamber of Commerce'
    },
    {
      year: '2023',
      title: 'Innovation in Technology Solutions',
      organization: 'East Africa Technology Summit'
    },
    {
      year: '2023',
      title: 'Young Entrepreneur of the Year - Finalist',
      organization: 'Tanzania Entrepreneurship Awards'
    }
  ]

  const filteredResources = selectedCategory === 'all'
    ? mediaResources
    : mediaResources.filter(resource => resource.category === selectedCategory)

  return (
    <div className="min-h-screen bg-white">
      <PageIntro
        title="Press and"
        highlight="media"
        description="Find Neuraltale news, company information and resources for journalists and partners."
        icon={Newspaper}
        action={{ href: "#contact", label: "Media inquiries" }}
      />

      {/* Company Overview */}
      <section className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-6">
                About Neuraltale
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2025, Neuraltale is Tanzania's leading IT equipment supplier
                and technology solutions provider. We specialize in enterprise networking,
                M-Pesa integration, and custom software development for businesses across
                SME, hospitality, education, and retail sectors.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: 'Founded', value: '2025' },
                  { label: 'Employees', value: '50+' },
                  { label: 'Clients Served', value: '500+' },
                  { label: 'Projects Completed', value: '1,000+' }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-corporate-ocean">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <Image src="/enterprise-it.webp" width={1120} height={1120} alt="IT specialists working in a networking room" className="aspect-[5/4] w-full rounded-3xl object-cover" />
          </div>
        </div>
      </section>

      {/* Founder Bio */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Leadership
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the visionary leader driving technology transformation across Tanzania.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-corporate-paper rounded-2xl p-8 lg:p-12">
              <div className="grid lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-1">
                  <div aria-hidden="true" className="grid aspect-square max-w-40 place-items-center rounded-full bg-corporate-mist text-5xl font-semibold text-corporate-ocean">JN</div>
                </div>
                <div className="lg:col-span-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Julius Peter Ntale</h3>
                  <p className="text-lg text-corporate-ocean mb-4">Founder & Chief Executive Officer</p>

                  <p className="text-gray-600 mb-4">
                    Julius is a technology entrepreneur and software engineer with over 8 years of experience
                    in the IT industry. He founded Neuraltale in 2025 with a vision to bridge the
                    technology gap for businesses in Tanzania through innovative and affordable solutions.
                  </p>

                  <p className="text-gray-600 mb-6">
                    Under his leadership, Neuraltale has grown from a startup to Tanzania's leading IT equipment
                    supplier, serving over 500 businesses across multiple sectors. Julius holds a degree in
                    Software Engineering and is passionate about leveraging technology to solve real-world problems.
                  </p>

                  <div className="flex space-x-4">
                    <a
                      href="https://linkedin.com/in/juliusntale"
                      className="text-corporate-ocean hover:text-corporate-primary"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Julius Ntale on LinkedIn"
                      aria-label="Connect with Julius Ntale on LinkedIn"
                    >
                      <FaLinkedin className="w-6 h-6" />
                    </a>
                    <a
                      href="https://twitter.com/juliusntale"
                      className="text-corporate-accent hover:text-corporate-ocean"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Julius Ntale on Twitter"
                      aria-label="Follow Julius Ntale on Twitter"
                    >
                      <FaTwitter className="w-6 h-6" />
                    </a>
                    <a
                      href="mailto:juliusntale@neuraltale.com"
                      className="text-gray-600 hover:text-gray-700"
                      title="Email Julius Ntale"
                      aria-label="Send email to Julius Ntale"
                    >
                      <FaEnvelope className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Media Resources */}
      <section className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Media Resources
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Download our logo or request photos and documents from the media team.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {mediaCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg border-2 transition-all duration-300 ${selectedCategory === category.id
                    ? 'bg-corporate-primary text-white border-corporate-primary'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-corporate-accent hover:text-corporate-ocean'
                  }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource) => (
              <div key={resource.id} className="flex flex-col items-start rounded-3xl bg-white p-6 shadow-sm">
                <span className="text-sm font-semibold text-corporate-ocean">{resource.format}</span>
                <h3 className="mt-3 text-xl font-semibold">{resource.title}</h3>
                <p className="mb-6 mt-2 text-gray-600">{resource.description}</p>
                {resource.downloadUrl ? (
                  <a className="action-primary mt-auto" href={resource.downloadUrl} download>
                    <FaDownload aria-hidden="true" /> Download
                  </a>
                ) : (
                  <a className="site-text-link mt-auto" href={'mailto:helpdesk@neuraltale.com?subject=' + encodeURIComponent('Media request for ' + resource.title)}>
                    <FaEnvelope aria-hidden="true" /> Request by email
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Colors */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Brand Colors
            </h2>
            <p className="text-lg text-gray-600">
              Official Neuraltale brand color palette
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Golden Yellow', hex: '#FFC107', rgb: 'RGB(255, 193, 7)', bgClass: 'bg-[#FFC107]' },
              { name: 'Navy Blue', hex: '#002855', rgb: 'RGB(0, 40, 85)', bgClass: 'bg-[#002855]' },
              { name: 'Teal', hex: '#00838F', rgb: 'RGB(0, 131, 143)', bgClass: 'bg-[#00838F]' },
              { name: 'Cream', hex: '#F5E6D3', rgb: 'RGB(245, 230, 211)', bgClass: 'bg-[#F5E6D3]' }
            ].map((color, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-full h-24 rounded-lg mb-4 border border-gray-200 ${color.bgClass}`}
                />
                <h3 className="font-semibold text-gray-900 mb-1">{color.name}</h3>
                <p className="text-sm text-gray-600">{color.hex}</p>
                <p className="text-xs text-gray-500">{color.rgb}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Press Releases
            </h2>
            <p className="text-lg text-gray-600">
              Latest news and announcements from Neuraltale
            </p>
          </div>

          <div className="space-y-6">
            {pressReleases.map((release) => (
              <div key={release.id} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{release.title}</h3>
                    <p className="text-gray-600 mb-3">{release.excerpt}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(release.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <a
                      href={'mailto:helpdesk@neuraltale.com?subject=' + encodeURIComponent('Press release request for ' + release.title)}
                      className="inline-flex items-center space-x-2 bg-corporate-primary text-white px-4 py-2 rounded-lg hover:bg-corporate-ocean transition-colors duration-300"
                    >
                      <FaEnvelope aria-hidden="true" />
                      <span>Request PDF</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Awards & Recognition
            </h2>
            <p className="text-lg text-gray-600">
              Industry recognition and achievements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {awards.map((award, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{award.title}</h3>
                <p className="text-gray-600 mb-1">{award.organization}</p>
                <p className="text-corporate-ocean font-medium">{award.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Contact */}
      <section id="contact" className="py-16 bg-corporate-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-6">
            Media Inquiries
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            For press inquiries, interview requests, or additional information,
            please contact our media relations team.
          </p>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-corporate-deep rounded-lg p-6">
              <h3 className="font-semibold text-white mb-4">General Media Inquiries</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="w-5 h-5 text-corporate-gold" />
                  <span>helpdesk@neuraltale.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaPhone className="w-5 h-5 text-corporate-gold" />
                  <span>+255 653 520 829</span>
                </div>
              </div>
            </div>

            <div className="bg-corporate-deep rounded-lg p-6">
              <h3 className="font-semibold text-white mb-4">CEO Interviews</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <FaEnvelope className="w-5 h-5 text-corporate-gold" />
                  <span>juliusntale@neuraltale.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FaLinkedin className="w-5 h-5 text-corporate-gold" />
                  <span>linkedin.com/in/juliusntale</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-gray-400 mt-8">
            Response time: Within 24 hours for urgent requests, 48 hours for general inquiries.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Press
