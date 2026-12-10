'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'

const primaryLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Industries', href: '/industries' },
  { label: 'Case studies', href: '/case-studies' },
]

const companyLinks = [
  { label: 'About us', href: '/about' },
  { label: 'Office location', href: '/location' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Press & media', href: '/press' },
  { label: 'Support', href: '/support' },
]

const navLink = 'flex min-h-11 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-[#30465b] transition-colors hover:bg-slate-50 hover:text-[#0c2744] aria-[current=page]:font-semibold aria-[current=page]:text-[#071a30]'

export default function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [companyOpen, setCompanyOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const companyButton = useRef<HTMLButtonElement>(null)

  const closeMenus = () => {
    setMenuOpen(false)
    setCompanyOpen(false)
  }

  return (
    <header className="relative z-40 h-[4.5rem]">
      <div className="fixed inset-x-0 top-0 border-b border-slate-200 bg-white">
        <nav
          aria-label="Primary navigation"
          className="site-container flex h-[4.5rem] items-center gap-3"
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
          <Link href="/" aria-label="Neuraltale home" onClick={closeMenus} className="mr-auto flex shrink-0 items-center gap-1.5 text-[#0c2744]">
            <Image src="/logo.svg" alt="" width={40} height={40} />
            <span className="text-xl font-bold tracking-[-0.05em]">Neuraltale</span>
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
            className="grid size-11 place-items-center rounded-md border border-slate-200 text-[#0c2744] hover:bg-slate-50 lg:hidden"
          >
            {menuOpen ? <X size={23} aria-hidden="true" /> : <Menu size={23} aria-hidden="true" />}
          </button>

          <div
            id="primary-menu"
            className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] flex-col overflow-y-auto border-b border-slate-200 bg-white p-5 shadow-lg lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-4 lg:overflow-visible lg:border-0 lg:p-0 lg:shadow-none xl:gap-9`}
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
                  className="ml-3 border-l border-slate-200 bg-white pl-2 lg:absolute lg:right-0 lg:top-full lg:ml-0 lg:min-w-48 lg:rounded-lg lg:border lg:p-2 lg:shadow-lg"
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
            <Link
              href="/#contact"
              onClick={closeMenus}
              className="mt-3 inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#102d4a] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1d4263] lg:mt-0"
            >
              Contact us <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <a
            href="https://wa.me/255653520829"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Neuraltale on WhatsApp (opens in a new tab)"
            onClick={closeMenus}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-md bg-[#13754a] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#0d5c3a]"
          >
            <FaWhatsapp size={20} aria-hidden="true" />
            <span className="hidden sm:inline lg:hidden xl:inline">WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  )
}
