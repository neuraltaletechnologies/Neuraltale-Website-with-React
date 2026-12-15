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
      <div className="border-b border-black/10 bg-[#242429]">
        <div className="site-container flex flex-col gap-4 py-6 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.12em] text-[#cdcbd8]">Technology we work with</p>
          <ul className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-3 text-[1.02rem] font-bold tracking-tight text-white sm:justify-between sm:gap-x-8 sm:text-xl">
            {technologies.map((brand) => <li key={brand}>{brand}</li>)}
          </ul>
        </div>
      </div>

      <section id="services" aria-labelledby="services-title" className="site-section scroll-mt-20 bg-[#f5f4f1] text-[#191a1d]">
        <div className="site-container grid items-start gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="services-title" className="max-w-[10em] text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-none tracking-[-0.065em]">What can we help you with?</h2>
            <Link href="/services" className="site-text-link mt-5">View all services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="border-t border-black/25">
            {services.map(({ name, description, category, href, icon: Icon }) => (
              <details key={category} className="group border-b border-black/25">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-5 hover:text-[#593ccf] [&::-webkit-details-marker]:hidden">
                  <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                  <span className="flex-1 text-lg font-semibold tracking-tight sm:text-2xl">{name}</span>
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full border border-black/20 text-xl leading-none group-open:rotate-45">+</span>
                </summary>
                <div className="pb-5 pl-[2.4rem]">
                  <p className="max-w-lg leading-7 text-slate-700">{description}</p>
                  <Link href={href ?? `/services#${category}`} className="site-text-link mt-2">Explore {name.toLowerCase()} <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="work" aria-labelledby="work-title" className="site-section border-y border-[#dfdce7] bg-[#eeedf5]">
        <div className="site-container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <div>
              
              <h2 id="work-title" className="text-[clamp(2.4rem,5vw,4.4rem)] font-semibold leading-none tracking-[-0.065em] text-[#191a1d]">Selected projects</h2>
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
