import CorporateServicesPage from '@/components/sections/CorporateServices'

export default function Services() {
  return (
    <main className="min-h-screen bg-white">
      <CorporateServicesPage />
    </main>
  )
}

export const metadata = {
  title: 'Software Development, Business IT & Networks in Tanzania',
  description: 'Neuraltale provides custom software development, IT and cloud infrastructure, and equipment supply for businesses in Dar es Salaam and across Tanzania.',
  alternates: { canonical: '/services/' },
  keywords: ['enterprise software', 'IT consulting', 'cloud services', 'custom development', 'technology solutions', 'business automation', 'neuraltale'],
  openGraph: {
    title: 'Software Development, Business IT & Networks in Tanzania | Neuraltale',
    description: 'Explore custom software, IT infrastructure, and equipment supply services from Neuraltale in Dar es Salaam.',
    url: '/services/',
    images: ['/og-image.png'],
  },
}
