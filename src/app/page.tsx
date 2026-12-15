import type { Metadata } from 'next'
import ContactForm from '@/components/sections/ContactForm'
import Hero from '@/components/sections/Hero'
import HomeOverview from '@/components/sections/HomeOverview'
import StructuredData from '@/components/SEO/StructuredData'
import ResourceHints from '@/components/utils/ResourceHints'
import { organizationSchema, localBusinessSchema, serviceSchemas, websiteSchema, productCatalogSchema, storeSchema } from '@/lib/seo'

const title = 'Technology Solutions & Enterprise IT in Tanzania'
const description = 'Neuraltale builds custom software, deploys IT infrastructure and business networks, and supplies equipment for businesses in Dar es Salaam and across Tanzania.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/' },
  keywords: [
    // Technology Solutions (Primary)
    'technology solutions Tanzania',
    'software development Dar es Salaam',
    'custom software Tanzania',
    'AI integration Dar es Salaam',
    'M-Pesa integration Tanzania',
    'IoT solutions Dar es Salaam',
    'cloud solutions Tanzania',
    'digital transformation Dar es Salaam',
    'enterprise IT Tanzania',
    'business automation Tanzania',
    'tech consulting Dar es Salaam',
    // Network Solutions
    'network infrastructure Tanzania',
    'TP-Link Omada Tanzania',
    'UniFi network Dar es Salaam',
    'hotel WiFi solutions Tanzania',
    'enterprise networking Dar es Salaam',
    'network security Tanzania',
    'WiFi installation Dar es Salaam',
    // Enterprise Equipment (Supporting)
    'enterprise laptops Tanzania',
    'business computers Dar es Salaam',
    'workstation computers Tanzania',
    'Dell enterprise solutions Tanzania',
    'HP business laptops Dar es Salaam',
    'Lenovo ThinkPad Tanzania',
    'Lenovo ThinkPad Tanzania',
    'Apple MacBook Pro Tanzania',
    'IT equipment supplier Dar es Salaam',
    // Additional Equipment Keywords (SEO Support)
    'desktop computers Tanzania',
    'business laptops Tanzania',
    'laptop supplier Dar es Salaam',
    'SSD Tanzania',
    'computer accessories Dar es Salaam',
    'smartphones Tanzania',
    'computer mouse Tanzania',
    'monitors Dar es Salaam',
    'printers Tanzania',
    'RAM memory Tanzania',
    // Services
    'IT equipment supplier Tanzania',
    'computer supplier Dar es Salaam',
    'laptop repair Tanzania',
    'computer repair Dar es Salaam',
    'IT support Tanzania',
    'network installation Dar es Salaam'
  ],
  openGraph: {
    title: `${title} | Neuraltale`,
    description,
    url: '/',
    type: 'website',
    siteName: 'Neuraltale',
    images: [{ url: '/enterprise-it.webp', width: 1120, height: 1120, alt: 'Two IT professionals in a networking room' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | Neuraltale`,
    description,
    images: ['/enterprise-it.webp'],
  }
}

const homePageSchema = [
  organizationSchema,
  localBusinessSchema,
  productCatalogSchema,
  storeSchema,
  serviceSchemas.networkInstallation,
  serviceSchemas.mpesaIntegration,
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://neuraltale.com/#webpage",
    "url": "https://neuraltale.com",
    "name": "Technology Solutions & Enterprise IT Provider Tanzania | Neuraltale",
    "description": description,
    "isPartOf": { "@id": websiteSchema['@id'] },
    "mentions": {
      "@type": "SoftwareApplication",
      "@id": "https://maliup.app/#product",
      "name": "Mali Up",
      "url": "https://maliup.app/",
      "publisher": { "@id": organizationSchema['@id'] }
    },
    "breadcrumb": {
      "@type": "BreadcrumbList", 
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://neuraltale.com"
        }
      ]
    },
    "mainEntity": {
      "@type": "Organization",
      "@id": "https://neuraltale.com/#organization"
    }
  }
]

export default function Home() {
  return (
    <>
      <ResourceHints />
      <StructuredData data={homePageSchema} />
      <StructuredData data={websiteSchema} />
      <main className="min-h-screen bg-white">
        <Hero />
        <HomeOverview />
        <ContactForm />
      </main>
    </>
  )
}
