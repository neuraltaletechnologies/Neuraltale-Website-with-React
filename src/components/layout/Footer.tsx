import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Github, Instagram, Linkedin, Twitter } from 'lucide-react'

const linkGroups = [
  {
    title: 'Services',
    links: [
      { label: 'Custom software', href: '/services#development' },
      { label: 'IT infrastructure', href: '/services#infrastructure' },
      { label: 'Equipment supply', href: '/services#equipment' },
      { label: 'Technology consulting', href: '/services#consulting' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '/#about' },
      { label: 'Case studies', href: '/case-studies' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Support', href: '/support' },
    ],
  },
]

const socialLinks = [
  { label: 'LinkedIn', href: 'https://linkedin.com/company/neuraltale', icon: Linkedin },
  { label: 'Instagram', href: 'https://instagram.com/neuraltaletechnologiestz', icon: Instagram },
  { label: 'GitHub', href: 'https://github.com/neuraltaletechnologies', icon: Github },
  { label: 'X', href: 'https://twitter.com/neuraltaletech', icon: Twitter },
]

export default function Footer() {
  return (
    <footer className="bg-corporate-deep text-slate-300">
      <div className="site-container">
        <div className="grid gap-x-8 gap-y-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.75fr_1fr] lg:py-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" aria-label="Neuraltale home" className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-white">
              <Image src="/logo.svg" alt="" width={34} height={34} className="rounded-full bg-white" />
              Neuraltale
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6">Custom software, IT infrastructure, and equipment for businesses in Tanzania.</p>
          </div>

          {linkGroups.map(({ title, links }) => (
            <div key={title}>
              <h2 className="mb-4 text-sm font-semibold text-white">{title}</h2>
              <ul className="space-y-3 text-sm">
                {links.map(({ label, href }) => (
                  <li key={href}><Link href={href} className="hover:text-white hover:underline">{label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="mb-4 text-sm font-semibold text-white">Contact</h2>
            <address className="space-y-3 text-sm not-italic">
              <div><a href="mailto:helpdesk@neuraltale.com" className="break-words hover:text-white hover:underline">helpdesk@neuraltale.com</a></div>
              <div><a href="tel:+255653520829" className="hover:text-white hover:underline">+255 653 520 829</a></div>
              <div>
                <Link href="/location" className="inline-flex items-center gap-1.5 hover:text-white hover:underline">
                  Dar es Salaam, Tanzania <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </address>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-xs">
          <p>&copy; Neuraltale. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-white hover:underline">Privacy</Link>
            <Link href="/terms" className="hover:text-white hover:underline">Terms</Link>
            <Link href="/sitemap-page" className="hover:text-white hover:underline">Sitemap</Link>
          </div>
          <ul className="flex gap-1">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={href}>
                <a href={href} aria-label={label} className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-corporate-ocean hover:text-white">
                  <Icon size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
