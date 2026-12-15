import Image from 'next/image'
import { SiDell, SiHp, SiTplink, SiUbiquiti } from 'react-icons/si'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import ServiceOverview from './ServiceOverview'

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
      <div className="technology-strip">
        <div className="site-container">
          <p>Technology we work with</p>
          <ul>
            <li><SiDell size={47} aria-label="Dell" /></li>
            <li><SiHp size={40} aria-label="HP" /></li>
            <li className="text-3xl font-bold tracking-tighter">Lenovo</li>
            <li><SiUbiquiti size={28} /> Ubiquiti</li>
            <li className="tracking-tight"><SiTplink size={27} /> tp-link</li>
          </ul>
        </div>
      </div>
      <ServiceOverview />
      <section id="work" aria-labelledby="work-title" className="site-section scroll-mt-16 bg-corporate-paper">
        <div className="site-container">
          <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <h2 id="work-title" className="section-title">Selected projects</h2>
            <Link href="/case-studies" className="site-text-link">Read case studies <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.name} className="overflow-hidden rounded-3xl bg-white shadow-sm">
                <div className="relative aspect-[1.9] overflow-hidden border-b border-corporate-border bg-slate-100">
                  <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 375px, (min-width: 640px) 46vw, 94vw" className="object-cover object-top" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold text-corporate-ocean">{project.category}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-corporate-primary">
                    <a href={project.url} className="inline-flex items-baseline gap-2 hover:underline">
                      {project.name} <ArrowUpRight size={16} className="shrink-0 self-center" aria-hidden="true" />
                    </a>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{project.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 grid gap-4 border-t border-corporate-border pt-8 md:grid-cols-[0.65fr_1fr_1fr] md:items-start">
            <h3 className="text-xl font-semibold tracking-tight text-corporate-primary">Our products</h3>
            {products.map((product) => (
              <a key={product.name} href={product.url} className="group flex items-start justify-between gap-4 rounded-2xl border border-corporate-border p-4 text-corporate-primary transition-colors hover:bg-white">
                <span>
                  <span className="block text-sm font-semibold">{product.name}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-600">{product.description}</span>
                </span>
                <ArrowUpRight size={17} className="mt-0.5 shrink-0 text-slate-500 group-hover:text-corporate-primary" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-title" className="site-section scroll-mt-20">
        <div className="site-container grid gap-6 md:grid-cols-[1fr_1fr] md:items-center md:gap-16">
          <Image src="/enterprise-it.webp" alt="IT specialists working in a networking room" width={1120} height={1120} className="aspect-[5/4] w-full rounded-[32px] object-cover" />
          <div>
            <p className="section-label">About Neuraltale</p>
            <h2 id="about-title" className="section-title mb-5">Your technology team in Dar es Salaam</h2>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              From Dar es Salaam, we help businesses choose, deploy, and support the systems they rely on every day. Our team brings software development, infrastructure, and equipment procurement together for projects across Tanzania.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/industries" className="site-text-link">Industries we serve <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href="/location" className="site-text-link">Find our office <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
