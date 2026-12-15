'use client'

import { Headphones } from 'lucide-react'
import PageIntro from './PageIntro'
import { useState, type FormEvent } from 'react'
import { useEmailForm, validateSupportForm } from '@/hooks/useEmailForm'
import type { SupportFormData } from '@/lib/emailjs'
import Link from 'next/link'
import {
  FaPhone,
  FaEnvelope,
  FaWhatsapp,
  FaSearch,
  FaBook,
  FaTicketAlt,
  FaChevronDown,
  FaChevronUp,
  FaExclamationTriangle,
  FaInfoCircle,
  FaArrowRight
} from 'react-icons/fa'

const SupportPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [ticketForm, setTicketForm] = useState<SupportFormData>({
    name: '',
    email: '',
    company: '',
    priority: 'Medium',
    category: '',
    subject: '',
    description: ''
  })
  const { isSubmitting, isSuccess, error, submitForm, resetForm } = useEmailForm()
  const [validationErrors, setValidationErrors] = useState<string[]>([])

  const supportCategories = [
    { id: 'all', name: 'All Topics', count: 24 },
    { id: 'network', name: 'Network Issues', count: 8 },
    { id: 'software', name: 'Software Support', count: 6 },
    { id: 'hardware', name: 'Hardware Problems', count: 4 },
    { id: 'security', name: 'Security Concerns', count: 3 },
    { id: 'billing', name: 'Billing & Account', count: 3 }
  ]

  const faqs = [
    {
      id: 1,
      category: 'network',
      question: 'My Wi-Fi network is running slowly. What should I check first?',
      answer: 'Start by checking the number of connected devices, as too many devices can slow down your network. Also verify your internet speed with your ISP, check for interference from other devices, and ensure your router firmware is up to date. If you have an Omada or UniFi setup, check the controller for any alerts or issues.'
    },
    {
      id: 2,
      category: 'network',
      question: 'How do I reset my Omada access point?',
      answer: 'To reset an Omada access point: 1) Locate the reset button on the device, 2) With the device powered on, press and hold the reset button for 10 seconds, 3) Release the button and wait for the device to reboot (LED indicators will show the status), 4) The device will return to factory defaults and need to be reconfigured through the Omada Controller.'
    },
    {
      id: 3,
      category: 'software',
      question: 'I cannot access my POS system. What should I do?',
      answer: 'First, check your internet connection and ensure all cables are properly connected. Try restarting the POS terminal and check if the software loads properly. If using a cloud-based system, verify your internet connection is stable. Contact our support team if the issue persists - we provide remote assistance for POS systems.'
    },
    {
      id: 4,
      category: 'software',
      question: 'How do I update my business software?',
      answer: 'Software updates depend on your specific system. For cloud-based solutions, updates are automatic. For local installations, check the software\'s help menu for update options. We recommend scheduling updates during off-peak hours. Our team can assist with major updates to ensure business continuity.'
    },
    {
      id: 5,
      category: 'security',
      question: 'I suspect my network has been compromised. What should I do immediately?',
      answer: 'Immediately disconnect from the internet, change all passwords (especially admin passwords), run a security scan on all devices, and contact our security team. Document any suspicious activities and preserve logs if possible. We offer emergency security response within 2 hours for critical issues.'
    },
    {
      id: 6,
      category: 'hardware',
      question: 'My network equipment is not powering on. How can I troubleshoot?',
      answer: 'Check the power adapter and ensure it\'s properly plugged in. Try a different power outlet and check if the power LED indicator is showing. For PoE devices, verify the PoE injector or switch is working. If the device still doesn\'t power on, it may need replacement - contact us for hardware support.'
    },
    {
      id: 7,
      category: 'billing',
      question: 'How can I view my service invoice and payment history?',
      answer: 'Log into your client portal at portal.Neuraltale.co.tz to view all invoices and payment history. You can also request invoices via email or contact our billing department. We accept payments via bank transfer, mobile money (M-Pesa, Airtel Money), and cash payments at our offices.'
    },
    {
      id: 8,
      category: 'billing',
      question: 'What is included in my support package?',
      answer: 'Support packages vary by service level. Basic support includes email support and knowledge base access. Premium support includes 24/7 phone support, remote assistance, on-site visits, and priority response times. Enterprise clients receive dedicated support managers and proactive monitoring.'
    }
  ]

  const supportChannels = [
    {
      icon: FaPhone,
      title: '24/7 Phone Support',
      description: 'Call us anytime for urgent technical issues',
      contact: '+255653520829',
      availability: 'Available 24/7',
      responseTime: 'Immediate',
      priority: 'Critical & Urgent Issues'
    },
    {
      icon: FaWhatsapp,
      title: 'WhatsApp Support',
      description: 'Quick support via WhatsApp messaging',
      contact: '+255 987 654 321',
      availability: '6 AM - 10 PM EAT',
      responseTime: '< 15 minutes',
      priority: 'General Questions & Issues'
    },
    {
      icon: FaEnvelope,
      title: 'Email Support',
      description: 'Detailed technical support via email',
      contact: 'support@Neuraltale.co.tz',
      availability: 'Business Hours',
      responseTime: '< 2 hours',
      priority: 'Non-Urgent Issues'
    },
    {
      icon: FaTicketAlt,
      title: 'Support Tickets',
      description: 'Track your support requests online',
      contact: 'portal.Neuraltale.co.tz',
      availability: '24/7 Access',
      responseTime: 'Varies by Priority',
      priority: 'All Issue Types'
    }
  ]

  const knowledgeBase = [
    { title: 'Business Wi-Fi', description: 'Compare Omada and UniFi for your hotel.', link: '/blog/omada-vs-unifi-hotels-tanzania' },
    { title: 'Network equipment', description: 'Questions to ask before choosing equipment.', link: '/blog/sme-networking-questions-before-buying' },
    { title: 'M-Pesa vouchers', description: 'Set up a Wi-Fi hotspot with mobile payments.', link: '/blog/captive-portal-mpesa-vouchers-guide' },
    { title: 'Website domains', description: 'Choose the right domain for your business.', link: '/blog/domain-types-guide-tanzania' },
  ]

  const filteredFaqs = selectedCategory === 'all'
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory)

  const searchFilteredFaqs = filteredFaqs.filter(faq =>
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleTicketSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const errors = validateSupportForm(ticketForm)
    setValidationErrors(errors)
    if (errors.length === 0) await submitForm(ticketForm, 'support')
  }

  return (
    <div className="min-h-screen bg-white">
      <PageIntro
        title="Technical"
        highlight="support"
        description="Choose a support channel, browse common questions or submit a ticket to our team."
        icon={Headphones}
      />

      {/* Support Channels */}
      <section className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Multiple Ways to Get Support
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Choose the support channel that works best for your situation.
              We're available 24/7 for critical issues.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {supportChannels.map((channel, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                  <channel.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{channel.title}</h3>
                <p className="text-gray-600 mb-4">{channel.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex flex-wrap justify-between gap-2 break-all">
                    <span className="text-gray-500">Contact:</span>
                    <span className="font-medium text-gray-900">{channel.contact}</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 break-all">
                    <span className="text-gray-500">Available:</span>
                    <span className="font-medium text-gray-900">{channel.availability}</span>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2 break-all">
                    <span className="text-gray-500">Response:</span>
                    <span className="font-medium text-teal-600">{channel.responseTime}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="text-xs text-gray-500">Best for: </span>
                  <span className="text-xs font-medium text-gray-700">{channel.priority}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Knowledge Base */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Self-Service Knowledge Base
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Read practical guides from our team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {knowledgeBase.map((resource, index) => (
              <Link
                key={index}
                href={resource.link}
                className="bg-corporate-paper rounded-lg p-6 hover:bg-gray-100 transition-colors duration-300 block"
              >
                <div className="w-12 h-12 bg-corporate-mist rounded-lg flex items-center justify-center mb-4">
                  <FaBook className="w-6 h-6 text-corporate-ocean" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{resource.title}</h3>
                <p className="text-gray-600 mb-3">{resource.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-corporate-ocean">Read guide</span>
                  <FaArrowRight className="w-4 h-4 text-corporate-ocean" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-corporate-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Quick answers to the most common questions from our clients.
            </p>
          </div>

          {/* Search and Filter */}
          <div className="mb-8">
            <div className="max-w-2xl mx-auto mb-6">
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search FAQs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {supportCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg border transition-all duration-300 ${selectedCategory === category.id
                      ? 'bg-corporate-primary text-white border-teal-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-teal-300 hover:text-teal-600'
                    }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>

          {/* FAQ List */}
          <div className="max-w-4xl mx-auto space-y-4">
            {searchFilteredFaqs.map((faq) => (
              <div key={faq.id} className="bg-white rounded-lg border border-gray-200">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-corporate-paper transition-colors duration-300"
                >
                  <h3 className="font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  {expandedFaq === faq.id ? (
                    <FaChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  ) : (
                    <FaChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === faq.id && (
                  <div className="px-6 pb-4">
                    <div className="border-t border-gray-200 pt-4">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {searchFilteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <FaInfoCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No FAQs Found</h3>
              <p className="text-gray-600">Try adjusting your search or contact our support team.</p>
            </div>
          )}
        </div>
      </section>

      {/* Support Ticket Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-gray-900 mb-4">
              Submit a Support Ticket
            </h2>
            <p className="text-lg text-gray-600">
              Can't find the answer you're looking for? Submit a support ticket and our
              technical team will help you.
            </p>
          </div>

          <div className="bg-corporate-paper rounded-2xl p-8">
            <form method="post" onSubmit={handleTicketSubmit} onChange={resetForm} className="space-y-6">
              {isSuccess && validationErrors.length === 0 && <p role="status" className="text-corporate-ocean">Support request sent.</p>}
              {validationErrors.length > 0 && <p role="alert" className="text-red-700">{validationErrors.join('. ')}.</p>}
              {error && validationErrors.length === 0 && (
                <p role="alert" className="text-red-700">
                  {error} <a className="underline" href="mailto:juliusntale30@gmail.com">Email Neuraltale</a>
                </p>
              )}
              <fieldset disabled={isSubmitting} className="min-w-0 space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={ticketForm.name}
                    onChange={(e) => setTicketForm({ ...ticketForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={ticketForm.email}
                    onChange={(e) => setTicketForm({ ...ticketForm, email: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company/Organization
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={ticketForm.company}
                    onChange={(e) => setTicketForm({ ...ticketForm, company: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Priority Level *
                  </label>
                  <select
                    name="priority"
                    value={ticketForm.priority}
                    onChange={(e) => setTicketForm({ ...ticketForm, priority: e.target.value as SupportFormData['priority'] })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                    required
                  >
                    <option value="Low">Low - General Question</option>
                    <option value="Medium">Medium - Minor Issue</option>
                    <option value="High">High - Service Disruption</option>
                    <option value="Critical">Critical - System Down</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Issue Category *
                </label>
                <select
                  name="category"
                  value={ticketForm.category}
                  onChange={(e) => setTicketForm({ ...ticketForm, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                >
                  <option value="">Select a category</option>
                  <option value="network">Network Issues</option>
                  <option value="software">Software Support</option>
                  <option value="hardware">Hardware Problems</option>
                  <option value="security">Security Concerns</option>
                  <option value="billing">Billing & Account</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  name="subject"
                  value={ticketForm.subject}
                  onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                  placeholder="Brief description of your issue"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detailed Description *
                </label>
                <textarea
                  name="description"
                  value={ticketForm.description}
                  onChange={(e) => setTicketForm({ ...ticketForm, description: e.target.value })}
                  rows={6}
                  placeholder="Please provide detailed information about your issue, including any error messages, steps to reproduce, and what you've already tried..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start">
                  <FaExclamationTriangle className="w-5 h-5 text-yellow-600 mt-0.5 mr-3 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-yellow-800 mb-1">Response Time Expectations</h4>
                    <ul className="text-sm text-yellow-700 space-y-1">
                      <li>• Critical: Within 30 minutes</li>
                      <li>• High: Within 2 hours</li>
                      <li>• Medium: Within 4 hours</li>
                      <li>• Low: Within 1 business day</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={isSuccess}
                  className="bg-corporate-primary text-white px-8 py-4 rounded-lg hover:bg-teal-700 transition-colors duration-300 flex items-center space-x-2 mx-auto"
                >
                  <FaTicketAlt className="w-5 h-5" />
                  <span>{isSubmitting ? 'Sending…' : 'Submit Support Ticket'}</span>
                </button>
              </div>
              </fieldset>
            </form>
          </div>
        </div>
      </section>

      {/* Emergency Support */}
      <section className="py-16 bg-red-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <FaExclamationTriangle className="w-8 h-8 text-red-600 mr-3" />
            <h2 className="text-3xl font-bold text-red-900">Emergency Support</h2>
          </div>
          <p className="text-lg text-red-700 mb-8">
            System completely down? Critical security breach? Call our emergency hotline
            for immediate assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+255653520829"
              className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <FaPhone className="w-5 h-5" />
              <span>Emergency: +255653520829</span>
            </a>
            <a
              href="https://wa.me/255987654321"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-corporate-primary text-white px-8 py-4 rounded-lg hover:bg-teal-700 transition-colors duration-300 flex items-center justify-center space-x-2"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>WhatsApp Emergency</span>
            </a>
          </div>
          <p className="text-sm text-red-600 mt-4">
            Available 24/7 for critical issues that affect business operations
          </p>
        </div>
      </section>
    </div>
  )
}

export default SupportPage
