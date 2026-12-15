import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Code2, Compass, Monitor, Network, Plus, ShieldCheck, Workflow } from 'lucide-react'
import styles from './ServiceOverview.module.css'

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

export default function ServiceOverview({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? 'h1' : 'h2'
  const catalog = standalone ? '' : '/services'

  return (
    <section id="services" aria-labelledby="services-title" className={styles.section}>
      <div className={`site-container ${styles.layout}`}>
        <div>
          <Heading id="services-title" className={styles.title}>
            What can we<br /> help you with?
          </Heading>
          <Link className={styles.all} href={catalog + '#all-services'}>
            View all services <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.list}>
          {services.map(({ name, description, category, href, icon: Icon }) => (
            <details key={category} className={styles.row}>
              <summary>
                <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
                {name}
                <span className={styles.toggle} aria-hidden="true">
                  <Plus size={15} />
                </span>
              </summary>
              <div className={styles.description}>
                <p>{description}</p>
                <Link href={href ?? catalog + '#' + category} className="site-text-link mt-2">
                  Explore {name.toLowerCase()} <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
