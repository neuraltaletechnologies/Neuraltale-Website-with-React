import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className={styles.hero}>
      <div className={styles.photo}>
        <Image src="/enterprise-it.webp" alt="IT professionals working in a networking room" fill preload sizes="(max-width: 700px) 100vw, 60vw" className="object-cover" />
      </div>
      <div className="site-container relative">
        <div className={styles.copy}>
          <p className={styles.location}><MapPin size={15} aria-hidden="true" /> Dar es Salaam, Tanzania</p>
          <h1 id="home-title">Technology for<br />the way you<br /><span>work.</span></h1>
          <p className={styles.description}>Custom software, connected workplaces, and the equipment that keeps your business running.</p>
          <div className={styles.actions}>
            <Link href="#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></Link>
            <Link href="#services">Explore services <ArrowDown size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
