import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, CodeXml, Wifi } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className={styles.hero}>
      <div className={`site-container ${styles.stage}`}>
        <div className={styles.copy}>
          <h1 id="home-title">
            <span>Technology</span>{' '}
            <span>built for your</span>{' '}
            <span><mark>business.</mark></span>
          </h1>
          <p>We build software, install networks and supply IT equipment for businesses across Tanzania.</p>
          <div className={styles.actions}>
            <Link href="#services" className="action-primary">Our services <ArrowDown size={18} /></Link>
            <Link href="#work" className="action-secondary">See our work <ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <div className={styles.art}>
          <Image src="/zuri-hero.webp" alt="Zuri, Neuraltale’s brand character, holding a laptop" fill preload sizes="(max-width: 719px) 100vw, (max-width: 1280px) 54vw, 680px" className={styles.portrait} />
          <span className={styles.code}><CodeXml strokeWidth={2.8} /></span>
          <span className={styles.wifi}><Wifi strokeWidth={3.5} /></span>
          <svg className={styles.rays} aria-hidden="true" viewBox="0 0 85 80" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
            <path d="M9 39 20 7 M29 51 66 20 M43 69 77 63" />
          </svg>
        </div>
      </div>
    </section>
  )
}
