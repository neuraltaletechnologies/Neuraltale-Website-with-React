import Link from 'next/link'
import { ArrowUpRight, type LucideIcon } from 'lucide-react'

type PageIntroProps = {
  title: string
  highlight: string
  description: string
  icon: LucideIcon
  action?: { href: string; label: string }
}

export default function PageIntro({ title, highlight, description, icon: Icon, action }: PageIntroProps) {
  return (
    <section className="page-intro">
      <div className="site-container">
        <h1>{title} <mark>{highlight}</mark></h1>
        <p>{description}</p>
        {action && (
          <Link className="action-primary" href={action.href}>
            {action.label} <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        )}
        <span aria-hidden="true" className="page-intro-icon"><Icon strokeWidth={1.75} /></span>
      </div>
    </section>
  )
}
