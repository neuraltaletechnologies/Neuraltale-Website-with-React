import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Code2, Compass, Monitor, Network, ShieldCheck, Workflow } from 'lucide-react'

const technologies = ['Dell', 'HP', 'Lenovo', 'Ubiquiti', 'TP-Link']

const services = [
  {
    name: 'Custom software',
    description: 'Web and mobile apps, business automation, and AI integrations built around how your teams work.',
    category: 'development',
    icon: Code2,
  },
  {
    name: 'IT infrastructure & networks',
    description: 'Business Wi-Fi, secure networks, and cloud infrastructure for offices, hotels, and growing teams.',
    category: 'infrastructure',
    icon: Network,
  },
  {
    name: 'Equipment supply',
    description: 'Source workstations, networking devices, and peripherals suited to your needs and budget.',
    category: 'equipment',
    icon: Monitor,
  },
  {
    name: 'Systems integration',
    description: 'Connect your hardware, software, and payment workflows, including M-Pesa integration.',
    category: 'integration',
    href: '/solutions#integrations',
    icon: Workflow,
  },
  {
    name: 'Security & access control',
    description: 'Protect your premises with CCTV, access control, automated gates, and perimeter security.',
    category: 'security',
    icon: ShieldCheck,
  },
  {
    name: 'Technology consulting',
    description: 'Assess your current systems, plan technology investments, and prioritize the work your business needs.',
    category: 'consulting',
    icon: Compass,
  },
]

const projects = [
  {
    name: 'The Link Africa',
    category: 'Community platform',
    description: 'A digital hub for entrepreneurship, education, and business opportunities across Africa.',
    image: '/the-link-africa-preview.webp',
    url: 'https://thelink.africa',
  },
  {
    name: 'Barra Beach',
    category: 'Tourism website',
    description: 'A destination website that helps visitors discover Barra Beach and plan their stay.',
    image: '/barra-beach-preview.webp',
    url: 'https://barrabeach.tz/',
  },
  {
    name: 'Hillsview Production',
    category: 'Media portfolio',
    description: 'A portfolio website for a team offering video production and post-production services.',
    image: '/hillsview-preview.webp',
    url: 'https://www.hillsviewproduction.com',
  },
]

const products = [
  {
    name: 'Mali Up',
    description: 'Our POS, invoicing, and stock management app for Tanzanian small businesses.',
    url: 'https://maliup.app/',
  },
  {
    name: 'Neurashop',
    description: 'Shop computers, networking gear, and accessories online.',
    url: 'https://neurashop.neuraltale.com',
  },
]

export default function HomeOverview() {
  return (
    <>
      <div className="border-b border-slate-200 bg-[#f5f7fa]">
        <div className="site-container flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-slate-600">Technology we work with</p>
          <ul className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-3 text-[1.02rem] font-bold tracking-tight text-slate-600 sm:justify-between sm:gap-x-8 sm:text-xl">
            {technologies.map((brand) => <li key={brand}>{brand}</li>)}
          </ul>
        </div>
      </div>

      <section id="services" aria-labelledby="services-title" className="site-section scroll-mt-20">
        <div className="site-container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <p className="section-label">What we do</p>
              <h2 id="services-title" className="section-title">Technology services for business</h2>
            </div>
            <Link href="/services" className="site-text-link">View all services <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ name, description, category, href, icon: Icon }) => (
              <li key={category}>
                <Link
                  href={href ?? `/services#${category}`}
                  className="group block h-full rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-[#b3c0cf] hover:bg-[#f7f9fc] sm:p-7"
                >
                  <div className="mb-6 flex items-center justify-between">
                    <span className="grid size-11 place-items-center rounded-lg bg-[#fff4dc] text-[#724b14]">
                      <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={18} className="text-slate-500 transition-colors group-hover:text-[#0c2744]" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-[#0c2744]">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" aria-labelledby="work-title" className="site-section border-y border-[#ece7dc] bg-[#f8f6f1]">
        <div className="site-container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              <p className="section-label">Portfolio</p>
              <h2 id="work-title" className="section-title">Selected projects</h2>
            </div>
            <Link href="/case-studies" className="site-text-link">Read case studies <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.name} className="overflow-hidden rounded-xl border border-[#e8e2d7] bg-white">
                <div className="relative aspect-[1.9] overflow-hidden border-b border-[#e8e2d7] bg-slate-100">
                  <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 375px, (min-width: 640px) 46vw, 94vw" className="object-cover object-top" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-[#75501d]">{project.category}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#0c2744]">
                    <a href={project.url} className="inline-flex items-baseline gap-2 hover:underline">
                      {project.name} <ArrowUpRight size={16} className="shrink-0 self-center" aria-hidden="true" />
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 border-t border-[#e1dbcf] pt-8 md:grid-cols-[0.65fr_1fr_1fr] md:items-start">
            <h3 className="text-xl font-semibold tracking-tight text-[#0c2744]">Our products</h3>
            {products.map((product) => (
              <a key={product.name} href={product.url} className="group flex items-start justify-between gap-4 rounded-lg border border-[#e1dbcf] p-4 text-[#0c2744] transition-colors hover:bg-white">
                <span>
                  <span className="block text-sm font-semibold">{product.name}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{product.description}</span>
                </span>
                <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-slate-500 group-hover:text-[#0c2744]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="site-section scroll-mt-20">
        <div className="site-container grid gap-6 md:grid-cols-[1fr_1fr] md:items-center md:gap-16">
          <div>
            <p className="section-label">About Neuraltale</p>
            <h2 id="about-title" className="section-title max-w-[14em]">A technology partner based in Tanzania</h2>
          </div>
          <div>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              From Dar es Salaam, we help businesses choose, deploy, and support the systems they rely on every day. Our team brings software development, infrastructure, and equipment procurement together for projects across Tanzania.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/about" className="site-text-link">About our company <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/location" className="site-text-link">Find our office <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
