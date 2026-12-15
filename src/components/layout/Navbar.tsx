'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const primaryLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Our work', href: '/case-studies' },
]

const companyLinks = [
  { label: 'About us', href: '/#about' },
  { label: 'Industries', href: '/industries' },
  { label: 'Office location', href: '/location' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Press & media', href: '/press' },
  { label: 'Support', href: '/support' },
]

const navLink = 'nav-link flex min-h-11 items-center gap-1.5 px-3 font-semibold transition-colors'

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, '') || '/'
  const [menuOpen, setMenuOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const companyButton = useRef<HTMLButtonElement>(null)

  const closeMenus = () => {
    setMenuOpen(false)
    setCompanyOpen(false)
  }

  return (
    <header className="sticky top-0 z-40">
      <div className="site-nav">
        <nav
          aria-label="Primary navigation"
          className="site-container flex h-[4.75rem] items-center gap-2 md:gap-4"
          onKeyDown={(event) => {
            if (event.key !== 'Escape') return
            if (companyOpen) {
              setCompanyOpen(false)
              companyButton.current?.focus()
            } else if (menuOpen) {
              closeMenus()
              menuButton.current?.focus()
            }
          }}
        >
          <Link href="/" aria-label="Neuraltale home" onClick={closeMenus} className="max-lg:mr-auto flex shrink-0 items-center gap-1.5">
            <Image src="/logo.svg" alt="" width={48} height={48} className="-mx-2" />
            <span className="brand-name">Neuraltale</span>
          </Link>

          <button
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-menu"
            onClick={() => {
              setMenuOpen(!menuOpen)
              setCompanyOpen(false)
            }}
            className="order-last grid size-10 place-items-center rounded-full bg-white/70 lg:hidden"
          >
            {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>

          <div
            id="primary-menu"
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.75rem)] flex-col overflow-y-auto border-b border-slate-200 bg-white p-5 shadow-lg lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:mx-auto lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
          >
            <ul className="flex flex-col lg:flex-row lg:items-center">
              {primaryLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={closeMenus} className={navLink}>{label}</Link>
                </li>
              ))}
              <li className="relative" onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setCompanyOpen(false)
              }}>
                <button
                  ref={companyButton}
                  type="button"
                  aria-expanded={companyOpen}
                  aria-controls="company-menu"
                  onClick={() => setCompanyOpen(!companyOpen)}
                  className={`${navLink} w-full justify-between lg:w-auto`}
                >
                  Company <ChevronDown size={15} aria-hidden="true" className={companyOpen ? 'rotate-180' : undefined} />
                </button>
                <ul
                  id="company-menu"
                  hidden={!companyOpen}
                  className="ml-3 border-l border-slate-200 bg-white pl-2 lg:absolute lg:right-0 lg:top-full lg:ml-0 lg:min-w-48 lg:rounded-2xl lg:border lg:p-2 lg:shadow-lg"
                >
                  {companyLinks.map(({ label, href }) => (
                    <li key={href}>
                      <Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={closeMenus} className={navLink}>{label}</Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <a href="https://neurashop.neuraltale.com" onClick={closeMenus} className={navLink}>
                  Shop <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
            <Link href="/#contact" onClick={closeMenus} className={navLink}>Contact</Link>
          </div>
          <a
            href="https://wa.me/255653520829"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Neuraltale on WhatsApp (opens in a new tab)"
            onClick={closeMenus}
            className="whatsapp-link"
          >
            <FaWhatsapp size={20} aria-hidden="true" />
            <span className="hidden min-[400px]:inline">WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
