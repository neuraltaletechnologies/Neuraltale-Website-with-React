import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-hidden bg-[#071a30] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,#163a5a,transparent_62%)]"
      />
      <div className="site-container relative grid items-center gap-9 py-12 sm:py-16 md:grid-cols-[1.05fr_1fr] md:gap-8 lg:gap-14 xl:gap-20">
        <div>
          <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffd475]">
            <span aria-hidden="true" className="h-px w-7 bg-current" />
            Technology solutions in Tanzania
          </p>
          <h1 id="home-title" className="max-w-[11em] text-[clamp(2.5rem,6vw,4.7rem)] font-semibold leading-[1.04] tracking-[-0.055em]">
            Technology that moves business <span className="text-[#ffd475]">forward.</span>
          </h1>
          <p className="mt-6 max-w-[30rem] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
            Neuraltale builds custom software, deploys IT infrastructure, and supplies the equipment businesses need to operate and grow.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-3 lg:gap-x-6">
            <Link href="#contact" className="inline-flex min-h-12 items-center gap-3 rounded-md bg-[#ffd475] px-4 text-sm font-semibold text-[#071a30] transition-colors hover:bg-[#ffe4a5] lg:px-5">
              Discuss your project <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="#services" className="inline-flex min-h-12 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#ffd475]">
              Explore services <ArrowDown size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <figure className="relative mr-2 aspect-[7/6] sm:mr-3 lg:aspect-[1.13]">
          <div aria-hidden="true" className="absolute inset-0 translate-x-2 translate-y-2 rounded-xl border border-[#ffd475]/60 sm:translate-x-3 sm:translate-y-3" />
          <div className="relative h-full overflow-hidden rounded-xl bg-[#183753]">
            <Image
              src="/enterprise-it.webp"
              alt=""
              fill
              preload
              sizes="(min-width: 1280px) 520px, (min-width: 1024px) 45vw, 94vw"
              className="object-cover object-center"
            />
          </div>
          <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 rounded-b-xl bg-gradient-to-t from-[#071a30] via-[#071a30]/80 to-transparent px-5 pb-4 pt-10 text-sm font-medium text-white sm:px-6">
            <MapPin size={16} className="text-[#ffd475]" aria-hidden="true" />
            Based in Dar es Salaam, Tanzania
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
